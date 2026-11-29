import { EFFORTS, type Effort, type Model, type Run } from "./models.ts";
import { MODEL_LIMIT_SHARE, type Plan, type Usage } from "./plans.ts";

export type Setup = { plan: Plan; model: Model; run: Run };

export type Catalog = { plans: Plan[]; models: Model[] };

export const MAX_COMPARED_MODELS = 5;

export const modelsInPlan = (models: Model[], { lab, excludedModels = [] }: Plan) =>
  models.filter((model) => model.lab === lab && !excludedModels.includes(model.id));

export const allSetups = ({ plans, models }: Catalog): Setup[] =>
  plans.flatMap((plan) =>
    modelsInPlan(models, plan).flatMap((model) => model.runs.map((run) => ({ plan, model, run }))),
  );

export const closestRun = (model: Model, effort: Effort): Run => {
  const target = EFFORTS.indexOf(effort);
  const distance = (run: Run) => Math.abs(EFFORTS.indexOf(run.effort) - target);
  return model.runs.reduce((closest, run) => (distance(run) <= distance(closest) ? run : closest));
};

export const isSameSetup = (a: Setup, b: Setup) => a.plan === b.plan && a.run === b.run;

export const monthlyTasks = ({ plan, model, run }: Setup, estimate: keyof Usage = "main") => {
  if (!plan.usage) return undefined;
  const limitShare = MODEL_LIMIT_SHARE[model.id] ?? 1;
  return (plan.usage[estimate].monthlyApiValue * limitShare) / run.costPerTask;
};

const byMostTasks = (a: Setup, b: Setup) => (monthlyTasks(b) ?? 0) - (monthlyTasks(a) ?? 0);

const affordableMatches = (catalog: Catalog, { plan, run: current }: Setup) =>
  allSetups(catalog)
    .filter(
      (setup) =>
        setup.plan.usage &&
        setup.plan.price <= plan.price &&
        setup.run.score >= current.score &&
        setup.run.codingAccuracy >= current.codingAccuracy,
    )
    .sort(byMostTasks);

export type Recommendation =
  | { kind: "stay"; pick: Setup }
  | { kind: "switch"; pick: Setup; usageRatio: number; isUncertain: boolean }
  | { kind: "unknown"; pick: Setup | undefined };

export const recommend = (catalog: Catalog, current: Setup): Recommendation => {
  const currentTasks = monthlyTasks(current);
  const [best] = affordableMatches(catalog, current);
  if (currentTasks === undefined) return { kind: "unknown", pick: best };

  const bestTasks = monthlyTasks(best)!;
  if (bestTasks <= currentTasks) return { kind: "stay", pick: current };

  return {
    kind: "switch",
    pick: best,
    usageRatio: bestTasks / currentTasks,
    isUncertain:
      best.plan !== current.plan && monthlyTasks(best, "low")! <= monthlyTasks(current, "high")!,
  };
};

export const comparedSetups = (catalog: Catalog, current: Setup, pick: Setup | undefined) => {
  const shown = affordableMatches(catalog, current)
    .filter(
      (setup, index, all) => all.findIndex(({ model }) => model === setup.model) === index,
    )
    .slice(0, MAX_COMPARED_MODELS);
  for (const required of [pick, current]) {
    if (required && !shown.some((setup) => isSameSetup(setup, required))) shown.push(required);
  }
  return shown.sort(byMostTasks);
};

export const plansWithoutEstimate = ({ plans }: Catalog, current: Setup) =>
  plans.filter(
    (plan) => !plan.usage && plan !== current.plan && plan.price <= current.plan.price,
  );
