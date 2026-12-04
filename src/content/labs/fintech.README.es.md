# FinTech Risk & Transaction Intelligence

Laboratorio original de scoring explicable para transacciones 100 % sintéticas. Combina reglas y desviación del perfil para generar una puntuación, alertas y un registro de auditoría local. **No es asesoramiento financiero, un modelo validado ni un sistema utilizado en producción.**

## Estado

- Demo funcional: validación, reglas, puntuación, umbrales, explicaciones y auditoría.
- Simulado: perfil, transacciones, decisiones y cálculos de features.
- Integración pendiente: streaming, feature store, modelo validado y gestión de casos.
- No se accede a transacciones ni cuentas reales.

## Valor y límites

El objetivo es demostrar ingeniería de decisiones revisables. Los pesos son didácticos y no tienen validación estadística ni regulatoria. No uses esta puntuación para decisiones financieras reales.

## Arquitectura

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

## Reglas actuales

- Importe >= 800: +14; importe >= 2000: +28 (no acumulativo).
- 00:00–05:00: +16.
- País OTHER: +24.
- Online e importe >= 1000: +10.
- Velocity >= 5: +22.
- Importe >= 3× la media: +14; >= 5×: +26 (no acumulativo).
- Umbrales: allow 0–39, review 40–69, block 70–100.

## Compromisos

Las reglas con nombre son reproducibles y fáciles de auditar, pero no capturan patrones complejos ni establecen la calidad de detección de fraude. La desviación respecto de la media requiere un historial representativo y point-in-time correctness; la demo solo usa la proporción entre el importe y la media proporcionada.

## Estructura sugerida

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

## Configuración local

```bash
bun install
bun run dev
bun test
```

Sin credenciales ni llamadas externas.

## `.env.example` — arquitectura futura

```dotenv
# Solo backend/secretos.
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

## Ejemplos

Riesgo bajo: BRL 120, 14 h, BR, tarjeta, velocity 1, media 150 → ningún factor, puntuación 0, allow.

Riesgo alto: BRL 2450, 03 h, BR, online, velocity 5, media 180 → factores de importe, hora, canal, velocity y desviación; puntuación 100, block didáctico.

## Seguridad, ética y validación

Se validan importes y horas; las entradas tienen límites. No hay datos personales. Producción requiere minimización, RBAC, cifrado, retención, equidad, posibilidad de impugnación y revisión humana. Evita la fuga de datos con divisiones temporales y features point-in-time correct.

## Pruebas

Cubrir cada regla y umbral, la no acumulatividad, los límites del esquema, perfiles sin historial y auditoría. Para ML futuro: precision/recall por umbral, PR-AUC, drift, falsos positivos y análisis por segmento; nunca solo accuracy.

## Hoja de ruta

- [ ] Feature store point-in-time y agregaciones por ventana.
- [ ] Backtesting temporal y calibración de umbrales.
- [ ] Modelo versionado con shadow deployment.
- [ ] Gestión de casos y overrides auditados.
- [ ] Supervisión de drift, equidad y coste de revisión.
