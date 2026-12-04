# AI Data Pipeline / Document Intelligence

Lab autoral de ingestão documental assíncrona simulada, com validação, normalização, deduplicação, enriquecimento, classificação, persistência, retries, checkpoints e DLQ.

## Status

- Demo funcional: lote local, falhas injetadas, métricas, traces e replay.
- Simulado: fila, workers, storage e classificação por regras.
- Integração pendente: broker, banco transacional, modelo de classificação e telemetria remota.
- Todos os documentos são sintéticos.

## Valor de negócio

Evita perda silenciosa e duplicidade em pipelines documentais. Permite explicar at-least-once delivery, idempotência e recuperação sem depender de infraestrutura paga.

## Arquitetura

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

## Decisões e trade-offs

- Idempotência: `externalId + hash(conteúdo normalizado)`; versões legítimas precisam de outra chave.
- Retry seletivo: transitórios recebem até duas novas tentativas; validação vai direto à DLQ.
- Checkpoint: evita repetir trabalho válido; produção precisa transação/outbox para alinhar estado e efeito.
- Backoff: `120 ms × 2^n`, apenas representado nos logs locais; adicionar jitter em workers reais.

## Estrutura sugerida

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

## Setup local

```bash
bun install
bun run dev
bun test
```

Não há credenciais ou serviços externos na demo básica.

## `.env.example` — workers futuros

```dotenv
# Somente backend/secrets.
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

## Cenário incluído

Seis documentos: quatro válidos únicos, um duplicado, um inválido e um com duas falhas transitórias. O resultado mostra eventos por etapa, correlation IDs, throughput/latência computacional, persistidos e DLQ. O replay corrige DOC-004 e cria nova execução.

## Segurança e limites

Até 25 itens por lote e 20 mil caracteres por documento. IDs são limitados; texto não é executado. Em produção: tenant isolation, criptografia, PII redaction, antivírus e quotas.

## Testes

Cobrir validação, hash estável, duplicados, retry exato, esgotamento para DLQ, checkpoint, replay e classificação. Adicionar testes de crash entre checkpoint e persistência ao usar banco real.

## Observabilidade e escala

Acompanhar consumer lag, latência por etapa, throughput, retries, duplicados e tamanho/idade da DLQ. Usar partições, backpressure, concorrência limitada e jitter. Correlation ID deve atravessar broker, worker e storage.

## Roadmap

- [ ] Broker real e consumers com backpressure.
- [ ] Outbox transacional e checkpoints duráveis.
- [ ] OCR e classificação por modelo com adapter.
- [ ] OpenTelemetry e dashboards.
- [ ] Replay autorizado com políticas de retenção.
