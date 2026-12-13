# Pipeline run record - Lab 10

| Field | Value |
|---|---|
| Students | Andrew Louis and Gustavo Garcia |
| GitHub | AndrewL-22 |
| Repository | https://github.com/AndrewL-22/cps5981-lab10 |
| Pull request (gate blocked) | https://github.com/AndrewL-22/cps5981-lab10/pull/1 |
| Gate policy version cited | 1.0.0 |

## Runs

| Run | Run ID | URL | Gate result | What it shows |
|---|---|---|---|---|
| A | 49010048611 | https://github.com/AndrewL-22/cps5981-lab10/actions/runs/49010048611 | PASSED · 17 findings · block 0 / warn 17 / record 0 | Starter policy: green on a vulnerable app |
| B | 49016422450 | https://github.com/AndrewL-22/cps5981-lab10/actions/runs/49016422450 | PASSED · 4 security tests failed (warn) · 21 findings · block 0 / warn 21 / record 0 | My security tests fail; starter policy still passes |
| C | 49021107417 | https://github.com/AndrewL-22/cps5981-lab10/actions/runs/49021107417 | BLOCKED · block 8 / warn 7 / record 6 · 4 failed security tests, 1 committed secret, 3 high lodash advisories | Policy v1 on a pull request: the gate blocks |
| D | 49022580683 | https://github.com/AndrewL-22/cps5981-lab10/actions/runs/49022580683 | PASSED · block 0 / warn 1 / record 2 | After remediation: passes with checks still firing |

Raw evidence for Run D is in `run-output/` and `dast/`. Run C's decision is in `run-output/gate-decision-run-C.md`.

## What Run A's green result proves

Run A proves only that the pipeline ran and that the starter policy, which warns on every finding and blocks nothing, let the build pass. It does not prove the app is secure, since there are 17 findings including a committed secret and high-severity lodash advisories, and nothing flagged the broken authorization.

## Coverage matrix

| Technique | Injection / code exec | Authorization logic | Config & headers | Crash inputs | Known CVEs | Committed secrets |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Secrets · gitleaks |   |   |   |   |   | ✓ |
| SCA · npm audit |   |   |   |   | ✓ |   |
| SAST · Semgrep | ✓ |   |   |   |   |   |
| Security tests · yours |   |   |   |   |   |   |
| DAST · ZAP baseline |   |   | ✓ |   |   |   |
| ShipShield (Station 7) | ✓ |   | ✓ |   |   |   |
| Manual review (Unit 9) |   |   |   |   |   |   |

**Classes with no ✓:** Authorization logic, Crash inputs

The matrix shows the scanners' coverage. In Run B my own security tests also detected the authorization flaw, code execution and the parser crashes, so writing tests closed gaps that the scanners left.

### The gap

Authorization logic. None of the techniques in Run A detected it. The seeded defect is that any logged-in student can read another student's financial ledger through /api/students/{id}/ledger, because the server checks for a session but never checks that the ledger belongs to that student. Crash inputs also had no finding in this run.

## Why Run B was green

The starter gate policy made that decision. In gate-policy.md version 0.1.0, the JSON rule block maps security_tests.fail to "warn". Its owner is listed as UNASSIGNED, so no named person has taken responsibility for that choice.

## What remains in Run D, and why it was allowed through

1. SAST html-in-template-string (app/server.js:74): allowed by rule sast.WARNING = warn. The search term is now escaped with escapeHtml, but the pattern rule still matches HTML built in a template string.
2. Secrets generic-api-key (commit 8f7e8d5): recorded by an exact-fingerprint exception approved by Andrew Louis, expiring 2027-01-31. The fake key was removed from the source and remains only in Git history.
3. DAST 10049 Non-Storable Content (informational): recorded by rule dast.informational = record. It results from the Cache-Control: no-store header added in the fixes.

## DAST: two alerts interpreted

Run D's scan reported only one alert, so the second example comes from Run A.

1. 10049 Non-Storable Content (informational, Run D): responses are marked so they are not cached, which is intended for student financial data and follows from the Cache-Control: no-store header. Decided by dast.informational = record.
2. 10038 Content Security Policy Header Not Set (medium, Run A): the browser had no limit on what the page could load or run, which made injected script such as the reflected search term more dangerous. Under policy v1.0.0 it was decided by dast.medium = warn (Run C). I added the header and it no longer appears in Run D.

## ShipShield second opinion

ShipShield covered no defect class that my pipeline did not. It found code execution through eval (high) and wildcard CORS (medium), for a security score of 77/100. It did not cover the empty authorization logic column, and it also did not report the hardcoded API key, the reflected HTML, the crash inputs or the lodash advisories. I used the free paste scan on the original app/server.js only (commit 8f7e8d5), so it could not check dependencies or Git history. It adds compliance reminders such as a privacy policy, but for security it did not fail differently in a useful way here.

> A clean run is not evidence of assurance. It is evidence that these checks did not fire.
