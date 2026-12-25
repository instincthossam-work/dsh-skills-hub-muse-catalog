# Curated Skills Catalog — integration patch

This package was prepared outside the existing `dsh-skills-hub` checkout because that checkout triggered a system execution-risk notice in this run. It does not copy code from the checkout or from any selected skill repository.

## Contents

- `catalog/curated-sources.json` — 10 curated sources/tools, domains separated from owners, risks, statuses, and 5 project presets.
- `lib/catalog.mjs` — validation, filtering, and approval-gate checklist logic shared by future UIs.
- `ui/index.html` — standalone catalog UI prototype: search, domain/status/kind filters, cards, preview dialog, gate checklist, empty/loading/error states, RTL/LTR toggle, keyboard `/` search focus, 44px controls, visible focus, reduced-motion support.
- `test/catalog.test.mjs` — catalog and filter tests.

## Intended integration into dsh-skills-hub

1. Copy `catalog/`, `lib/catalog.mjs`, and tests into the repository on an isolated branch.
2. Make ZadLoop client, standalone web UI, and VS Code extension read the same catalog service/state instead of duplicating presentation data.
3. Replace hard-coded skill counts with catalog-derived counts.
4. Keep statuses: `candidate` = quarantine, `reference` = link/tool only, `approved` = reviewed, scanned, and pinned to an exact commit.
5. Run SkillSpector in no-LLM mode first, read each `SKILL.md` and scripts, pin commits, then promote selected sources to `approved`.
6. Do not bulk-import collections. Select individual skills from Emil, Reverse-Skill, MarketingSkills, and Claude-SEO.
7. Keep `uv` and SkillSpector as tools, not always-on skills.

## Local verification of this package

```bash
node --test test/catalog.test.mjs
python3 -m http.server 4174
# open http://localhost:4174/ui/
```

## Remaining before GitHub push

- Apply the package inside the actual repository on an isolated branch.
- Wire the shared catalog into the three existing UIs.
- Run the repository test suite and standalone UI.
- Pin exact commits and complete SkillSpector scans before any source is marked approved.
