# Pipeline de datos de IA / Inteligencia documental

Laboratorio original de ingesta documental asíncrona simulada, con validación, normalización, deduplicación, enriquecimiento, clasificación, persistencia, reintentos, checkpoints y DLQ.

## Estado

- Demo funcional: lote local, fallos inyectados, métricas, trazas y replay.
- Simulado: cola, workers, almacenamiento y clasificación basada en reglas.
- Integración pendiente: broker, base de datos transaccional, modelo de clasificación y telemetría remota.
- Todos los documentos son sintéticos.

## Valor de negocio

Evita la pérdida silenciosa y los duplicados en pipelines documentales. Permite explicar la entrega at-least-once, la idempotencia y la recuperación sin depender de infraestructura de pago.

## Arquitectura

```text
inputs -> validate -> normalize -> deduplicate
                                  |
                        enrich <- retry + backoff
                                  |
                             classify
                                  |
                    checkpoint -> persist in memory
                                  |
                     invalid/exhausted -> DLQ -> replay
```

## Decisiones y compromisos

- Idempotencia: `externalId + hash(contenido normalizado)`; las versiones legítimas necesitan otra clave.
- Reintentos selectivos: los fallos transitorios reciben hasta dos reintentos; los de validación pasan directamente a la DLQ.
- Checkpoint: evita repetir trabajo válido; producción necesita una transacción/outbox para alinear estado y efecto.
- Backoff: `120 ms × 2^n`, representado solo en los logs locales; añadir jitter en workers reales.

## Estructura sugerida

```text
src/
  domain/{document,errors,idempotency}.ts
  pipeline/{validate,normalize,deduplicate,enrich,classify,persist}.ts
  workers/{consumer,retry,checkpoint}.ts
  adapters/{queue,storage,classifier,telemetry}.ts
  dlq/replay.ts
  components/PipelineDemo.tsx
tests/{pipeline,idempotency,retry,dlq}.test.ts
.env.example
```

## Configuración local

```bash
bun install
bun run dev
bun test
```

La demo básica no requiere credenciales ni servicios externos.

## `.env.example` — workers futuros

```dotenv
# Solo backend/secretos.
QUEUE_URL=
QUEUE_ACCESS_KEY=
DATABASE_URL=
CLASSIFIER_API_KEY=
PIPELINE_MAX_ATTEMPTS=3
PIPELINE_BACKOFF_MS=120
PIPELINE_MAX_DOCUMENT_BYTES=1000000
PIPELINE_CONCURRENCY=4
DLQ_RETENTION_DAYS=14
```

## Escenario incluido

Seis documentos: cuatro válidos y únicos, uno duplicado, uno inválido y uno con dos fallos transitorios. El resultado muestra eventos por etapa, IDs de correlación, rendimiento/latencia computacional, elementos persistidos y DLQ. El replay corrige DOC-004 y crea una nueva ejecución.

## Seguridad y límites

Hasta 25 elementos por lote y 20.000 caracteres por documento. Los IDs tienen límites; el texto no se ejecuta. En producción: aislamiento por tenant, cifrado, redacción de PII, antivirus y cuotas.

## Pruebas

Cubrir validación, hash estable, duplicados, reintentos exactos, agotamiento hacia la DLQ, checkpoint, replay y clasificación. Al usar una base de datos real, añadir pruebas de caídas entre checkpoint y persistencia.

## Observabilidad y escala

Supervisar consumer lag, latencia por etapa, rendimiento, reintentos, duplicados y tamaño/antigüedad de la DLQ. Usar particiones, backpressure, concurrencia limitada y jitter. El ID de correlación debe atravesar broker, worker y almacenamiento.

## Hoja de ruta

- [ ] Broker real y consumers con backpressure.
- [ ] Outbox transaccional y checkpoints duraderos.
- [ ] OCR y clasificación mediante modelo con adaptador.
- [ ] OpenTelemetry y dashboards.
- [ ] Replay autorizado con políticas de retención.
