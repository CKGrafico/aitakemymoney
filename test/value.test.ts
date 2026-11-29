import assert from "node:assert/strict";
import { test } from "node:test";

import { CATALOG } from "../lib/catalog.ts";
import {
  describeAccuracy,
  describeSwitch,
  formatAccuracy,
  formatScore,
  formatTaskCost,
  planLabel,
  runLabel,
} from "../lib/format.ts";
import { EFFORTS, MODELS, type Lab, type Model, type Run } from "../lib/models.ts";
import { PLANS, type Plan } from "../lib/plans.ts";
import {
  MAX_COMPARED_MODELS,
  allSetups,
  closestRun,
  comparedSetups,
  isSameSetup,
  modelsInPlan,
  monthlyTasks,
  plansWithoutEstimate,
  recommend,
  type Setup,
} from "../lib/value.ts";
import { EXPECTED_RECOMMENDATIONS } from "./expected-recommendations.ts";

const SOURCE = { label: "Test", url: "https://example.com" };

const createPlan = (
  id: string,
  lab: Lab,
  price: number,
  values?: { main: number; low?: number; high?: number },
): Plan => {
  const estimate = (monthlyApiValue: number) => ({ monthlyApiValue, source: SOURCE });
  return {
    id,
    lab,
    name: id,
    price,
    allowance: "",
    shortWindow: "",
    weeklyLimit: "",
    sources: [SOURCE],
    usage: values && {
      main: estimate(values.main),
      low: estimate(values.low ?? values.main),
      high: estimate(values.high ?? values.main),
    },
  };
};

const createModel = (id: string, lab: Lab, run: Partial<Run> = {}): Model => ({
  id,
  name: id,
  lab,
  released: "2026-01-01",
  inputPrice: 1,
  outputPrice: 1,
  runs: [
    {
      effort: "medium",
      score: 50,
      codingAccuracy: 40,
      costPerTask: 1,
      minutesPerTask: 10,
      ...run,
    },
  ],
});

const mine = createModel("mine", "Anthropic");
const other = createModel("other", "OpenAI");
const myPlan = createPlan("my-plan", "Anthropic", 100, { main: 100, high: 150 });
const current: Setup = { plan: myPlan, model: mine, run: mine.runs[0] };

const recommendWith = (plan: Plan, model = other) =>
  recommend({ plans: [myPlan, plan], models: [mine, model] }, current);

const setupLabel = ({ plan, model, run }: Setup) => `${plan.id} ${model.id} ${run.effort}`;

test("switches to the plan and model with more usage at the same price", () => {
  const result = recommendWith(createPlan("other-plan", "OpenAI", 100, { main: 200 }));
  assert.equal(result.kind, "switch");
  assert.equal(result.pick?.plan.id, "other-plan");
  assert.equal(result.kind === "switch" && result.usageRatio, 2);
});

test("never recommends a plan that costs more", () => {
  const result = recommendWith(createPlan("expensive", "OpenAI", 101, { main: 10_000 }));
  assert.equal(result.kind, "stay");
});

test("requires both the overall score and coding accuracy to match", () => {
  const plan = createPlan("other-plan", "OpenAI", 100, { main: 10_000 });
  const lowerScore = createModel("other", "OpenAI", { score: 49.99, codingAccuracy: 90 });
  const lowerAccuracy = createModel("other", "OpenAI", { score: 90, codingAccuracy: 39.99 });
  assert.equal(recommendWith(plan, lowerScore).kind, "stay");
  assert.equal(recommendWith(plan, lowerAccuracy).kind, "stay");
  assert.equal(recommendWith(plan, other).kind, "switch");
});

test("stays when another plan gives exactly the same usage", () => {
  const result = recommendWith(createPlan("equal", "OpenAI", 100, { main: 100 }));
  assert.equal(result.kind, "stay");
});

test("marks a switch uncertain unless its low estimate beats the current high estimate", () => {
  const isUncertain = (low: number) => {
    const result = recommendWith(createPlan("other-plan", "OpenAI", 100, { main: 200, low }));
    return result.kind === "switch" && result.isUncertain;
  };
  assert.equal(isUncertain(150), true);
  assert.equal(isUncertain(150.01), false);
});

test("a model change on the same plan isn't affected by the plan's estimate range", () => {
  const cheaper = createModel("cheaper", "Anthropic", { costPerTask: 0.9 });
  const result = recommend({ plans: [myPlan], models: [mine, cheaper] }, current);
  assert.ok(result.kind === "switch" && !result.isUncertain);
});

test("never compares usage for a plan without an estimate", () => {
  const unknownPlan = createPlan("unknown", "Anthropic", 100);
  const known = createPlan("known", "OpenAI", 100, { main: 1 });
  const catalog = { plans: [unknownPlan, known], models: [mine, other] };
  const result = recommend(catalog, { ...current, plan: unknownPlan });
  assert.deepEqual([result.kind, result.pick?.plan.id], ["unknown", "known"]);
  assert.equal(recommendWith(createPlan("unknown", "OpenAI", 100)).kind, "stay");
});

test("only offers models included in the plan", () => {
  const modelIds = (planId: string) =>
    modelsInPlan(MODELS, PLANS.find(({ id }) => id === planId)!).map(({ id }) => id);
  assert.ok(!modelIds("claude-pro").includes("claude-fable-5-2"));
  assert.ok(modelIds("claude-ultra").includes("claude-fable-5-2"));
  assert.deepEqual(modelIds("grok-ultra"), ["grok-4-7"]);
});

test("Fable gets half of the plan's estimate", () => {
  const plan = PLANS.find(({ id }) => id === "claude-ultra")!;
  const model = MODELS.find(({ id }) => id === "claude-fable-5-2")!;
  const run = model.runs[0];
  assert.equal(monthlyTasks({ plan, model, run }), 6801 / 2 / run.costPerTask);
});

test("uses the closest effort, preferring the higher one", () => {
  const find = (id: string) => MODELS.find((model) => model.id === id)!;
  assert.equal(closestRun(find("claude-opus-5-5"), "medium").effort, "medium");
  assert.equal(closestRun(find("grok-4-7"), "medium").effort, "high");
  assert.equal(closestRun(find("gemini-4-argon"), "low").effort, "medium");
});

test("every setup follows the published rule, and following a switch leads to staying", () => {
  const setups = allSetups(CATALOG);
  for (const setup of setups) {
    const result = recommend(CATALOG, setup);
    const matches = setups.filter(
      ({ plan, run }) =>
        plan.usage &&
        plan.price <= setup.plan.price &&
        run.score >= setup.run.score &&
        run.codingAccuracy >= setup.run.codingAccuracy,
    );
    const mostTasks = Math.max(...matches.map((match) => monthlyTasks(match)!));
    const name = setupLabel(setup);

    if (!setup.plan.usage) assert.equal(result.kind, "unknown", name);
    else if (mostTasks > monthlyTasks(setup)!) assert.equal(result.kind, "switch", name);
    else assert.equal(result.kind, "stay", name);

    if (result.kind === "switch") {
      assert.ok(matches.some((match) => isSameSetup(match, result.pick)), name);
      assert.equal(monthlyTasks(result.pick), mostTasks, name);
      assert.equal(recommend(CATALOG, result.pick).kind, "stay", name);
    }
  }
});

test("the snapshot gives the expected recommendation for every setup", () => {
  const actual = Object.fromEntries(
    allSetups(CATALOG).map((setup) => {
      const result = recommend(CATALOG, setup);
      const kind = result.kind === "switch" && result.isUncertain ? "uncertain" : result.kind;
      return [setupLabel(setup), [kind, result.pick ? setupLabel(result.pick) : null]];
    }),
  );
  assert.deepEqual(actual, EXPECTED_RECOMMENDATIONS);
});

test("the comparison shows affordable matches, the current setup and the pick once each", () => {
  for (const setup of allSetups(CATALOG)) {
    const { pick } = recommend(CATALOG, setup);
    const rows = comparedSetups(CATALOG, setup, pick);
    const name = setupLabel(setup);
    assert.equal(new Set(rows.map(setupLabel)).size, rows.length, name);
    assert.ok(rows.length <= MAX_COMPARED_MODELS + 2, name);
    assert.ok(rows.some((row) => isSameSetup(row, setup)), name);
    assert.ok(!pick || rows.some((row) => isSameSetup(row, pick)), name);
    for (const { plan, run } of rows) {
      assert.ok(plan.price <= setup.plan.price, name);
      assert.ok(run.score >= setup.run.score, name);
      assert.ok(run.codingAccuracy >= setup.run.codingAccuracy, name);
    }
  }
});

test("names affordable plans that have no estimate", () => {
  const namesFor = (planId: string) => {
    const plan = PLANS.find(({ id }) => id === planId)!;
    return plansWithoutEstimate(CATALOG, { ...current, plan }).map(({ id }) => id);
  };
  assert.deepEqual(namesFor("claude-pro"), []);
  assert.deepEqual(namesFor("claude-max"), ["chatgpt-pro-100", "grok-super"]);
  assert.deepEqual(namesFor("claude-ultra"), ["chatgpt-pro-100", "grok-super", "grok-ultra"]);
});

test("describes speed, savings, usage and accuracy", () => {
  const describe = (minutesPerTask: number, price = 100) => {
    const model = createModel("other", "OpenAI", { minutesPerTask });
    const plan = createPlan("other-plan", "OpenAI", price);
    const pick = { plan, model, run: model.runs[0] };
    return describeSwitch(current, { kind: "switch", pick, usageRatio: 4.2, isUncertain: false });
  };
  assert.equal(describe(1.5), "It's 85% faster and gives you about 4.2x the usage.");
  assert.equal(describe(5.652), "It's 43% faster and gives you about 4.2x the usage.");
  assert.equal(describe(10.5), "It's about the same speed and gives you about 4.2x the usage.");
  assert.equal(describe(16), "It's 60% slower but gives you about 4.2x the usage.");
  assert.equal(describe(52), "It takes 5.2x as long but gives you about 4.2x the usage.");
  assert.equal(
    describe(5, 20),
    "It's 50% faster and costs $80 less a month and gives you about 4.2x the usage.",
  );
  assert.equal(
    describeAccuracy(mine.runs[0], createModel("a", "OpenAI", { codingAccuracy: 41.4 }).runs[0]),
    "Coding accuracy goes from 40.00% to 41.40%.",
  );
});

test("displayed values keep the precision used to compare them", () => {
  for (const { run } of allSetups(CATALOG)) {
    assert.equal(Number(formatScore(run.score)), run.score);
    assert.equal(Number(formatAccuracy(run.codingAccuracy).slice(0, -1)), run.codingAccuracy);
    assert.equal(Number(formatTaskCost(run.costPerTask).slice(1)), run.costPerTask);
  }
});

test("every model has valid, unique, ordered runs", () => {
  assert.equal(new Set(MODELS.map(({ id }) => id)).size, MODELS.length);
  for (const { name, runs, released } of MODELS) {
    assert.match(released, /^\d{4}-\d{2}-\d{2}$/, name);
    const order = runs.map(({ effort }) => EFFORTS.indexOf(effort));
    assert.ok(order.length > 0, name);
    assert.deepEqual(order, [...new Set(order)].sort((a, b) => a - b), name);
    for (const run of runs) {
      assert.ok(run.score > 0 && run.score <= 100, runLabel({ model: MODELS[0], run }));
      assert.ok(run.codingAccuracy > 0 && run.codingAccuracy <= 100, name);
      assert.ok(run.costPerTask > 0 && run.minutesPerTask > 0, name);
    }
  }
});

test("every plan has a unique label, https sources and ordered estimates", () => {
  assert.equal(new Set(PLANS.map(planLabel)).size, PLANS.length);
  for (const { id, sources, usage } of PLANS) {
    const estimates = usage ? [usage.low, usage.main, usage.high] : [];
    for (const { url } of [...sources, ...estimates.map(({ source }) => source)]) {
      assert.equal(new URL(url).protocol, "https:", id);
    }
    const values = estimates.map(({ monthlyApiValue }) => monthlyApiValue);
    assert.deepEqual(values, [...values].sort((a, b) => a - b), id);
  }
});
