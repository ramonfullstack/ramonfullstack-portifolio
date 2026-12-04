# AI Data Pipeline / Document Intelligence

An original lab for simulated asynchronous document ingestion, with validation, normalization, deduplication, enrichment, classification, persistence, retries, checkpoints, and DLQ.

## Status

- Functional demo: local batch, injected failures, metrics, traces, and replay.
- Simulated: queue, workers, storage, and rule-based classification.
- Integration pending: broker, transactional database, classification model, and remote telemetry.
- All documents are synthetic.

## Business value

Prevents silent data loss and duplication in document pipelines. Demonstrates at-least-once delivery, idempotency, and recovery without depending on paid infrastructure.

## Architecture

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

## Decisions and trade-offs

- Idempotency: `externalId + hash(normalized content)`; legitimate versions need a different key.
- Selective retry: transient failures get up to two retries; validation failures go directly to the DLQ.
- Checkpoint: avoids repeating valid work; production needs a transaction/outbox to align state and effect.
- Backoff: `120 ms × 2^n`, represented only in local logs; add jitter in real workers.

## Suggested structure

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

## Local setup

```bash
bun install
bun run dev
bun test
```

The basic demo has no credentials or external services.

## `.env.example` — future workers

```dotenv
# Backend/secrets only.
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

## Included scenario

Six documents: four unique valid documents, one duplicate, one invalid, and one with two transient failures. The result shows events by stage, correlation IDs, computational throughput/latency, persisted items, and DLQ. Replay fixes DOC-004 and creates a new run.

## Security and limits

Up to 25 items per batch and 20,000 characters per document. IDs are bounded; text is not executed. In production: tenant isolation, encryption, PII redaction, antivirus, and quotas.

## Tests

Cover validation, stable hashing, duplicates, exact retry behavior, exhaustion to DLQ, checkpoint, replay, and classification. Add tests for crashes between checkpoint and persistence when using a real database.

## Observability and scale

Track consumer lag, latency per stage, throughput, retries, duplicates, and DLQ size/age. Use partitions, backpressure, bounded concurrency, and jitter. Correlation IDs must pass through broker, worker, and storage.

## Roadmap

- [ ] Real broker and consumers with backpressure.
- [ ] Transactional outbox and durable checkpoints.
- [ ] OCR and model-based classification through an adapter.
- [ ] OpenTelemetry and dashboards.
- [ ] Authorized replay with retention policies.
