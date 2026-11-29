# AI take my money

A one-page visualization that answers one question: is there a better AI plan and model for coding, for what you pay now or less?

Choose your plan, model and effort level. The page:

1. Looks at plans that cost the same as yours or less.
2. Keeps options with an overall score and coding accuracy at least as high as yours.
3. Picks the one with the most estimated monthly usage. If nothing gives you more, it tells you to keep your setup.

It then compares the top options by usage and coding accuracy. Speed is shown, but doesn't affect the pick.

- **Uncertain:** the pick is on another plan, and its low usage estimate doesn't beat your plan's high estimate.
- **Not compared:** a plan in your price range has no reliable usage estimate. It could be better or worse.
- **Usage limit unknown:** your own plan has no reliable usage estimate, so the page can't tell if another plan would give you more. It still compares speed and coding accuracy.

## Top picks

`/top` summarizes the best options without asking about your plan:

- **Best for your budget:** for each plan price, the option with the most estimated usage among models that are strong at coding. Strong means at least 80% of the top coding accuracy (`STRONG_CODING_PERCENT` in `lib/top.ts`). That cutoff is our choice. Overall score isn't used here.
- **Close call:** an option on another plan could match or beat the pick if its high estimate and the pick's low estimate are right. If there are several, the page names the one with the most usage on the main estimates.
- **Best at one thing:** the most accurate model at coding, and the fastest one that's strong at coding. These don't depend on usage, so models on plans with unknown limits can win.

If a top pick changes, update the expected results in `test/top.test.ts` and `e2e/page.spec.ts`.

Both pages are static. They have no backend, API keys or runtime data fetching.

## Run it

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Check it

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
pnpm test:e2e
```

`pnpm test:e2e` tests the production build in Google Chrome, so run `pnpm build` first. It checks every plan, model and effort combination and takes a few minutes.

The unit tests need a Node.js version that runs TypeScript files directly (22.18 or later).

## How usage is estimated

Providers don't publish limits that can be compared. Third parties estimate what a month of each plan would cost at API prices. The page divides that by the model's average API cost per task:

```
monthly tasks = plan's estimated monthly API value / API cost per task
```

- **Main estimate:** [Wokey](https://wokey.ai/coding-plan-comparison) for Claude and ChatGPT, because it measures real accounts on both with one method. Google uses [BenchLeader](https://www.benchleader.com/coding-plans), which has the only estimates we found for its plans.
- **Low and high estimates:** used only to mark a recommendation as uncertain.
- **Fable:** gets half of the plan's estimate because it can use up to half of the weekly limit on Claude Max and Ultra.

## Update the data

1. **Models:** update `lib/models.ts` from [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models). Each run needs its overall score, [FrontierCode 2.0](https://artificialanalysis.ai/evaluations/frontiercode-2-0) score, cost and time. If the index version changes, replace every model's numbers, because different versions use different scales. Then update `SNAPSHOT`.
2. **Plans:** check prices, limits, included models and usage estimates in `lib/plans.ts`. If there's no reliable estimate, leave out `usage`. Also check the account counts and notes in `app/page.tsx`.
3. Run every check above. The snapshot test fails if any recommendation changes. Check each change, then update `test/expected-recommendations.ts`.

New plans and models appear in the dropdowns automatically. To change the starting setup, edit `DEFAULT_PLAN`, `DEFAULT_MODEL` and `DEFAULT_EFFORT` in `components/explorer.tsx`.

## What the numbers can't tell you

- Usage is a rough guide. It assumes each model uses up its plan's limit in line with its API price, which may not be true. Estimates for the same plan can differ by almost 2x.
- Task cost and speed cover the whole benchmark, not just coding. Only coding accuracy comes from FrontierCode, because coding-only token counts weren't available for every effort level.
- Coding accuracy is the average FrontierCode 2.0 score. It checks if a change is good enough to merge. It isn't the share of your own tasks a model will get right.
- The match is strict, so an option that's 0.01 points lower on either measure is left out.
- Some estimates are old or cover former versions of a plan. Each Google plan has only one estimate, so the uncertainty check can miss problems there.
- ChatGPT Pro $100 and the Grok plans have no reliable current estimate, so they're never picked. The Grok plan details come from LimitDex because x.ai blocked the automated check.
- We couldn't confirm which token prices Artificial Analysis used for Carbon and Argon's cost per task.
