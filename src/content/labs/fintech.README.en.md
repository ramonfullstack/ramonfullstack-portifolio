# FinTech Risk & Transaction Intelligence

An original lab for explainable scoring of 100% synthetic transactions. It combines rules and profile deviation to generate a score, alerts, and a local audit trail. **This is not financial advice, a validated model, or a system used in production.**

## Status

- Functional demo: validation, rules, score, thresholds, explanations, and auditing.
- Simulated: profile, transactions, decisions, and feature calculations.
- Integration pending: streaming, feature store, validated model, and case management.
- No real transactions or accounts are accessed.

## Value and limits

The goal is to demonstrate engineering of reviewable decisions. The weights are instructional and have no statistical or regulatory validation. Do not use this score for real financial decisions.

## Architecture

```text
synthetic transaction -> schema validation -> features
                                               |
                                  named rules + profile ratio
                                               |
                               score 0..100 + explanations
                                               |
                         allow (<40) / review / block (>=70)
                                               |
                             rules=v1-demo audit event
```

## Current rules

- Amount >= 800: +14; amount >= 2000: +28 (not cumulative).
- 00:00–05:00: +16.
- Country OTHER: +24.
- Online and amount >= 1000: +10.
- Velocity >= 5: +22.
- Amount >= 3× average: +14; >= 5×: +26 (not cumulative).
- Thresholds: allow 0–39, review 40–69, block 70–100.

## Trade-offs

Named rules are reproducible and easy to audit, but do not capture complex patterns or establish fraud-detection quality. Deviation from the average requires representative history and point-in-time correctness; the demo uses only the ratio between the amount and the supplied average.

## Suggested structure

```text
src/
  domain/{transaction,risk-decision}.ts
  features/{profile,velocity,channel}.ts
  rules/{amount,hour,country,velocity}.ts
  scoring/{engine,thresholds,explain}.ts
  audit/events.ts
  components/FintechDemo.tsx
tests/{risk-rules,risk-thresholds,risk-validation}.test.ts
.env.example
```

## Local setup

```bash
bun install
bun run dev
bun test
```

No credentials or external calls.

## `.env.example` — future architecture

```dotenv
# Backend/secrets only.
STREAM_BROKER_URL=
STREAM_BROKER_TOKEN=
FEATURE_STORE_URL=
FEATURE_STORE_TOKEN=
RISK_MODEL_ENDPOINT=
RISK_MODEL_API_KEY=
RISK_REVIEW_THRESHOLD=40
RISK_BLOCK_THRESHOLD=70
RISK_RULES_VERSION=v1-demo
```

## Examples

Low risk: BRL 120, 14:00, BR, card, velocity 1, average 150 → no factors, score 0, allow.

High risk: BRL 2450, 03:00, BR, online, velocity 5, average 180 → amount, time, channel, velocity, and deviation factors; score 100, instructional block.

## Security, ethics, and validation

Values and times are validated; inputs are bounded. There is no personal data. Production requires minimization, RBAC, encryption, retention, fairness, appeals, and human review. Avoid data leakage with temporal splits and point-in-time-correct features.

## Tests

Cover each rule and threshold, non-cumulativity, schema limits, profiles without history, and auditing. For future ML: precision/recall by threshold, PR-AUC, drift, false positives, and segment analysis—never accuracy alone.

## Roadmap

- [ ] Point-in-time feature store and windowed aggregations.
- [ ] Temporal backtesting and threshold calibration.
- [ ] Versioned model with shadow deployment.
- [ ] Case management and audited overrides.
- [ ] Monitoring for drift, fairness, and review cost.
