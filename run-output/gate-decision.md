# Gate decision: PASSED

| Item | Value |
|---|---|
| Policy version | 1.0.0 |
| Policy owner | Andrew Louis, Student Repository Owner |
| Run ID | 49022580683 |
| Commit | fd6d90a31090be08c28b89e6e6b3d558a9625e21 |
| Findings | 3 (block 0, warn 1, record 2) |

| Decision | Source | Level | Finding | Where | Why |
|---|---|---|---|---|---|
| WARN | sast | WARNING | html-in-template-string | app/server.js:74 | rule sast.WARNING |
| RECORD | secrets | any | 8f7e8d514108c226d123bdd8a32a0f0775af3638:app/server.js:generic-api-key:13 | generic-api-key in app/server.js:13 (commit 8f7e8d5) | exception: Fake lab key that grants no access. Removed from source; it remains only in Git history. (approved by Andrew Louis, expires 2027-01-31) |
| RECORD | dast | informational | 10049 Non-Storable Content | 5 instance(s) | rule dast.informational |

> A clean run is not evidence of assurance. It is evidence that these checks did not fire.