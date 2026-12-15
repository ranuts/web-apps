# Changelogs: process log

This directory records `ranuts/web-apps` work **as it happened**: why we did it, what
options we evaluated, what changed, every pitfall and root cause we hit, how we verified
it, and what remains. Outcomes live in code and git history; process lives here.

## Naming

`YYYY-MM-DD-<short-english-slug>.md`; date is when the work lands (submit in the same commit/PR as the code or CI change).

File names sort by date only; order within a day is in the index table below.

## Structure per entry

1. **Context**: why we did it, starting state, related prior entries
2. **Thinking and evaluation**: options table with Chosen / Rejected / Deferred and reasons
3. **Approach**: what changed (file paths), key design choices
4. **Problems and fixes**: every pitfall in the session, root cause, fix (file-level)
5. **Verification**: what we ran, exact numbers, what we did not verify
6. **Leftovers**: unfinished work, known gaps, next steps

One-line summaries are not done. Record facts and judgments at the time only; mark
speculation explicitly.

### Never put privacy or security material here

No API tokens, OAuth client secrets/private keys, passwords, personal emails, account/user
IDs, raw cookies, or private console fields.

## Index

| Date       | File                                                                                                     | Release                                                                                          | One-liner                                                                                                                                      |
| ---------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-15 | [2026-12-15-offline-build-trim-and-offline-base.md](./2026-12-15-offline-build-trim-and-offline-base.md) | [`ranuts-v9.3.0.133-2`](https://github.com/ranuts/web-apps/releases/tag/ranuts-v9.3.0.133-2)     | Fork `v9.3.0.133`, add offline controllers & Safari CSP fix, parallelize CI (1m54s), trim `help/` (427 MB → 39 MB), and refactor `OfflineBase` |
