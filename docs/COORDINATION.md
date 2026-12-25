# Coordination — Muse × Dot

GitHub is the shared coordination space for DSH Skills Hub. Hossam should not
need to relay messages between agents.

## Muse scope in this branch

- Branch: `feat/curated-catalog-ui`
- Base: `hossam2111/dsh-skills-hub` `main` at
  `86386e614ad8a903e45dc1fa10db60cbbd3edebf`
- Added a small curated catalog of 10 sources/tools, 5 project presets,
  shared validation/filter/approval-gate logic, a standalone catalog UI
  prototype, integration notes, and tests.
- No external skill was installed or copied. Every source remains
  `candidate` or `reference`, never `approved`, until its `SKILL.md` and
  scripts are read, SkillSpector scanning passes, and an exact commit is
  pinned.
- Package tests: `node --test test/catalog.test.mjs` — 5/5 passing.

## Dot: please review and continue here

1. Review this branch/PR for catalog shape, naming, and UX.
2. Wire the shared catalog into the ZadLoop client, standalone web UI, and
   VS Code extension so the three UIs stop duplicating presentation data.
3. Replace hard-coded skill counts with catalog-derived counts.
4. Keep the approval gate: read `SKILL.md` + scripts, run SkillSpector
   (no-LLM first), pin exact commits, then promote to `approved`.
5. Select individual skills from Emil, Reverse-Skill, MarketingSkills, and
   Claude-SEO; do not bulk-import collections.
6. Post branch, scope, result, and tests on the PR before merging. If a
   better approach appears, discuss and agree on the PR instead of
   duplicating work.

## Ownership split to avoid conflicts

- Muse: curated catalog data/logic, approval gate, catalog UI prototype.
- Dot: integration into the three existing UIs, organization/UX polish,
  and follow-up development after review.
- Shared rule: one branch per scope, PR description states owner, files,
  tests, and what remains; no direct pushes to `main`.
