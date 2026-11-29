import { Disclosure } from "@/components/disclosure";
import { Explorer } from "@/components/explorer";
import { PageShell } from "@/components/page-shell";
import { Plans, RunsTable } from "@/components/reference-tables";
import { SourceLink } from "@/components/source-link";
import { SAME_SPEED_PERCENT, planLabel } from "@/lib/format";
import { SNAPSHOT } from "@/lib/models";
import { PLANS } from "@/lib/plans";

const ESTIMATE_LABEL = { main: "used for the pick", low: "low", high: "high" };

function Method() {
  return (
    <div className="grid max-w-2xl gap-4 text-muted-foreground">
      <p>
        We compare plans that cost the same as yours or less. We look for models with an overall
        score and coding accuracy at least as high as yours, then pick the option with the most
        estimated usage. If nothing gives you
        more usage, you stay. Speed doesn&apos;t affect the pick. A speed difference of up to{" "}
        {SAME_SPEED_PERCENT}% is &quot;about the same speed&quot;. Percentages are rounded.
      </p>
      <p>
        Plans limit usage, but providers don&apos;t publish limits we can compare. We use third-party
        estimates of what a month of each plan would cost at API prices, then divide by the
        model&apos;s API cost per task. This assumes every model uses up the limit in line with its
        API price, which may not be true. Fable gets half of Claude&apos;s estimate because it can
        use up to half of the weekly limit. The task cost and speed cover the whole benchmark, not
        just coding. Treat usage as a rough guide.
      </p>
      <ul className="grid gap-3">
        {PLANS.map(
          ({ id, usage, ...plan }) =>
            usage && (
              <li key={id}>
                <strong className="text-foreground">{planLabel({ id, ...plan })}</strong>
                <ul className="mt-1 list-disc pl-5">
                  {(["main", "low", "high"] as const)
                    .filter((key) => key === "main" || usage[key] !== usage.main)
                    .map((key) => (
                      <li key={key}>
                        ${usage[key].monthlyApiValue.toLocaleString("en-US")} a month (
                        {ESTIMATE_LABEL[key]}):{" "}
                        <SourceLink href={usage[key].source.url}>
                          {usage[key].source.label}
                        </SourceLink>
                      </li>
                    ))}
                </ul>
              </li>
            ),
        )}
      </ul>
      <p>
        If the pick&apos;s lowest estimate doesn&apos;t beat your plan&apos;s highest, we call the
        recommendation uncertain. We found only one estimate for each Google plan, so this check can
        miss uncertainty there. SemiAnalysis measured ChatGPT Pro $200 before OpenAI restored its
        limit on October 29, and BenchLeader&apos;s figure is for a former version of that plan.
        Wokey measures real accounts: 134 for Claude Pro, 14 for Claude Max, 56 for Claude Ultra, 5
        for ChatGPT Plus and 14 for ChatGPT Pro $200. We found no reliable current estimate for
        ChatGPT Pro $100 or the Grok plans, so we can&apos;t pick them.
      </p>
      <p>
        Scores, coding accuracy, costs, times, release dates and token prices come from the{" "}
        <SourceLink href={SNAPSHOT.url}>{SNAPSHOT.index}</SourceLink>, checked {SNAPSHOT.date},
        except for the price details below. We include current Anthropic, Google, OpenAI and xAI
        models that score at least 35 at their highest measured effort. Claude runs marked
        &quot;Default Fallback&quot; in the source include its fallback setup.
      </p>
      <p>
        Gemini 4 Carbon and Argon are shown at $4 / $20 per 1M input / output tokens, which starts
        on December 1, 2026. Until then, Google charges $2 / $10 (
        <SourceLink href="https://ai.google.dev/gemini-api/docs/pricing">
          Google API pricing
        </SourceLink>
        , checked {SNAPSHOT.date}). We
        couldn&apos;t confirm which prices their cost per task uses, so their usage could be wrong.
      </p>
      <p>
        Claude Haiku 5.5 is shown at its price for prompts up to 100,000 tokens. Longer prompts cost
        $0.50 / $2.50 (
        <SourceLink href="https://platform.claude.com/docs/en/about-claude/pricing">
          Anthropic API pricing
        </SourceLink>
        , checked {SNAPSHOT.date}).
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <PageShell current="/">
      <Explorer />
      <Disclosure title="Check subscription limits">
        <p className="mb-6 max-w-2xl text-muted-foreground">
          Where published, allowances are multiples of that company&apos;s own cheaper plan. Those
          base plans aren&apos;t comparable, so compare limits within a company only. Plans checked
          on {SNAPSHOT.date}.
        </p>
        <Plans />
      </Disclosure>
      <Disclosure title="See how we choose and our sources">
        <Method />
      </Disclosure>
      <Disclosure title="See every number">
        <RunsTable />
      </Disclosure>
    </PageShell>
  );
}
