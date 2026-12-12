# Gate decision: BLOCKED

| Item | Value |
|---|---|
| Policy version | 1.0.0 |
| Policy owner | Andrew Louis, Student Repository Owner |
| Run ID | 49021107417 |
| Commit | e3fe602470bfbc085d61f522334c660d1afb051c |
| Findings | 21 (block 8, warn 7, record 6) |

| Decision | Source | Level | Finding | Where | Why |
|---|---|---|---|---|---|
| BLOCK | security_tests | fail | SR-AUTHZ-02: a student cannot read another student's ledger | security-tests/ | rule security_tests.fail |
| BLOCK | security_tests | fail | SR-INJ-03: expression input is not executed | security-tests/ | rule security_tests.fail |
| BLOCK | security_tests | fail | INV-05: parser never throws on hostile input | security-tests/ | rule security_tests.fail |
| BLOCK | security_tests | fail | INV-05: parser never throws on 500 generated inputs | security-tests/ | rule security_tests.fail |
| BLOCK | secrets | any | 8f7e8d514108c226d123bdd8a32a0f0775af3638:app/server.js:generic-api-key:13 | generic-api-key in app/server.js:13 (commit 8f7e8d5) | rule secrets.any |
| BLOCK | sca | high | GHSA-35jh-r3h4-6jhm | lodash <4.17.21 | rule sca.high |
| BLOCK | sca | high | GHSA-p6mc-m468-83gw | lodash >=3.7.0 <4.17.19 | rule sca.high |
| BLOCK | sca | high | GHSA-r5fr-rjxr-66jc | lodash >=4.0.0 <=4.17.23 | rule sca.high |
| WARN | sast | WARNING | html-in-template-string | app/server.js:63 | rule sast.WARNING |
| WARN | sast | WARNING | eval-detected | app/server.js:69 | rule sast.WARNING |
| WARN | sca | moderate | GHSA-29mw-wpgm-hmr9 | lodash >=4.0.0 <4.17.21 | rule sca.moderate |
| WARN | sca | moderate | GHSA-xxjr-mmjv-4gpg | lodash >=4.0.0 <=4.17.22 | rule sca.moderate |
| WARN | dast | medium | 10038 Content Security Policy (CSP) Header Not Set | 2 instance(s) | rule dast.medium |
| WARN | dast | medium | 10098 Cross-Domain Misconfiguration | 4 instance(s) | rule dast.medium |
| WARN | dast | medium | 10020 Missing Anti-clickjacking Header | 2 instance(s) | rule dast.medium |
| RECORD | dast | low | 90004 Cross-Origin-Embedder-Policy Header Missing or Invalid | 2 instance(s) | rule dast.low |
| RECORD | dast | low | 90004 Cross-Origin-Opener-Policy Header Missing or Invalid | 2 instance(s) | rule dast.low |
| RECORD | dast | low | 10063 Permissions Policy Header Not Set | 2 instance(s) | rule dast.low |
| RECORD | dast | low | 10037 Server Leaks Information via "X-Powered-By" HTTP Response Header Field(s) | 5 instance(s) | rule dast.low |
| RECORD | dast | low | 10021 X-Content-Type-Options Header Missing | 4 instance(s) | rule dast.low |
| RECORD | dast | informational | 10049 Storable and Cacheable Content | 5 instance(s) | rule dast.informational |

> A clean run is not evidence of assurance. It is evidence that these checks did not fire.