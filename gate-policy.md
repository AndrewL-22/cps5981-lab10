# Gate policy - Cougar Advising

| Field | Value |
|---|---|
| Policy version | 1.0.0 |
| Owner (named person who can defend it) | Andrew Louis, Student Repository Owner |
| Last reviewed | 2026-12-12 |
| Override procedure | Only the policy owner may add an exception. Each names one exact finding, a reason, an approver and an expiry no more than 60 days out, and is committed through a pull request. |

## Rules

The pipeline reads **only** the JSON block below. `block` fails the build, `warn` passes and is shown in the summary, `record` passes and is written to the decision log only. A level with no rule defaults to `block`.

```json
{
  "policy_version": "1.0.0",
  "owner": "Andrew Louis, Student Repository Owner",
  "rules": {
    "security_tests": {
      "fail": "block"
    },
    "secrets": {
      "any": "block"
    },
    "sast": {
      "ERROR": "block",
      "WARNING": "warn",
      "INFO": "record"
    },
    "sca": {
      "critical": "block",
      "high": "block",
      "moderate": "warn",
      "low": "record",
      "info": "record"
    },
    "dast": {
      "high": "block",
      "medium": "warn",
      "low": "record",
      "informational": "record"
    }
  },
  "exceptions": [
    {
      "source": "secrets",
      "id": "8f7e8d514108c226d123bdd8a32a0f0775af3638:app/server.js:generic-api-key:13",
      "decision": "record",
      "reason": "Fake lab key that grants no access. Removed from source; it remains only in Git history.",
      "approved_by": "Andrew Louis",
      "expires": "2027-01-31"
    }
  ]
}
```

## Why each threshold is where it is

Security tests: any failure blocks because each test encodes a stated requirement that is currently false.
Secrets: any committed secret blocks because anyone who can read the history can copy it.
SAST: ERROR blocks, WARNING warns because pattern matches need a person to confirm them, INFO is recorded.
SCA: critical and high block because they are serious known vulnerabilities, moderate warns for planned updates, low and info are recorded.
DAST: high blocks, medium warns for review, low and informational are mostly hardening notes and are recorded.

## Findings that are real but do not block release

The gitleaks finding for the API key in app/server.js. The key is a fake lab value that grants no access. After it is removed from the source it will still exist in Git history, so that one fingerprint will get an exception with an expiry. All other secrets will still block.
