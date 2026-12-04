# FinTech Risk & Transaction Intelligence

Lab autoral de scoring explicável para transações 100% sintéticas. Combina regras e desvio do perfil para gerar score, alertas e trilha de auditoria local. **Não é aconselhamento financeiro, modelo validado ou sistema usado em produção.**

## Status

- Demo funcional: validação, regras, score, thresholds, explicações e auditoria.
- Simulado: perfil, transações, decisões e feature calculations.
- Integração pendente: streaming, feature store, modelo validado e case management.
- Nenhuma transação ou conta real é acessada.

## Valor e limites

O objetivo é demonstrar engenharia de decisões revisáveis. Os pesos são didáticos e não possuem validação estatística ou regulatória. Não use este score para decisões financeiras reais.

## Arquitetura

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

## Regras atuais

- Valor >= 800: +14; valor >= 2000: +28 (não cumulativo).
- 00h–05h: +16.
- País OTHER: +24.
- Online e valor >= 1000: +10.
- Velocity >= 5: +22.
- Valor >= 3× média: +14; >= 5×: +26 (não cumulativo).
- Thresholds: allow 0–39, review 40–69, block 70–100.

## Trade-offs

Regras nomeadas são reproduzíveis e fáceis de auditar, mas não capturam padrões complexos nem estabelecem qualidade de fraude. Desvio sobre a média precisa de histórico representativo e point-in-time correctness; a demo usa apenas a razão entre valor e média informada.

## Estrutura sugerida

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

## Setup local

```bash
bun install
bun run dev
bun test
```

Sem credenciais e sem chamadas externas.

## `.env.example` — arquitetura futura

```dotenv
# Somente backend/secrets.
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

## Exemplos

Baixo risco: BRL 120, 14h, BR, cartão, velocity 1, média 150 → nenhum fator, score 0, allow.

Alto risco: BRL 2450, 03h, BR, online, velocity 5, média 180 → fatores de valor, horário, canal, velocity e desvio; score 100, block didático.

## Segurança, ética e validação

Valores e horários são validados; entradas são limitadas. Não há dados pessoais. Produção exige minimização, RBAC, criptografia, retenção, fairness, contestação e revisão humana. Evite data leakage com splits temporais e features point-in-time correct.

## Testes

Cobrir cada regra e threshold, não cumulatividade, limites de schema, perfil sem histórico e auditoria. Para ML futuro: precision/recall por threshold, PR-AUC, drift, falsos positivos e análise por segmento — nunca apenas accuracy.

## Roadmap

- [ ] Feature store point-in-time e agregações por janela.
- [ ] Backtest temporal e calibração de thresholds.
- [ ] Modelo versionado com shadow deployment.
- [ ] Case management e overrides auditados.
- [ ] Monitoramento de drift, fairness e custo de revisão.
