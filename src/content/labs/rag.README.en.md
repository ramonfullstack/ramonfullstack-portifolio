# Enterprise RAG Knowledge Assistant

An original Retrieval-Augmented Generation lab with a public demo corpus, local ingestion, hybrid search, citations, and retrieval evaluation. This portfolio version uses hash embeddings and extractive answers: **it does not call an LLM, embedding service, or vector database**.

## Status

- Functional browser demo.
- Simulated: deterministic embeddings, in-memory index, and extractive generation.
- Integration pending: LLM, external embeddings, vector DB, and tenant ACLs.
- Not a system used by customers and not a claim of production deployment.

## Problem and value

Searching internal knowledge takes more than a text box: answers need evidence, abstention when context is missing, and repeatable evaluation. This lab makes those boundaries visible and testable.

## Architecture

```text
PDF / Markdown / TXT / public CORS URL / demo corpus
                         |
                  limits + parsing
                         |
              normalize + chunk + metadata
                         |
              local hash vectors + tokens
                         |
            vector + keyword -> rerank -> top-k
                         |
          extractive answer + citations OR fallback
                         |
             local precision@k / recall@k
```

## Stack and decisions

- TypeScript/React: UI and engine share typed contracts.
- PDF.js: text extraction in the browser, without uploading to third parties.
- Hash embeddings: reproducible and free; they do not represent real semantic embeddings.
- Hybrid retrieval: exact terms and vectors complement each other; scores require calibration.
- Extractive answers: less fluent than an LLM, but verifiable and without generative hallucinations.

## Suggested structure for a standalone repository

```text
src/
  adapters/{embedding,vector-store,answer}.ts
  ingestion/{pdf,markdown,url}.ts
  retrieval/{chunk,embed,hybrid,rerank}.ts
  evaluation/labeled-cases.ts
  components/RagDemo.tsx
  api/ingest.ts
  api/query.ts
tests/{retrieval,security,evaluation}.test.ts
public/corpus/*.md
.env.example
```

## Local setup

Prerequisites: Node.js 20+ and Bun.

```bash
bun install
bun run dev
bun test
```

The basic demo does not need environment variables or credentials.

## `.env.example` — future integrations, all optional

```dotenv
# Never expose these values with the VITE_ prefix or in the browser.
LLM_API_KEY=
LLM_MODEL=
EMBEDDING_API_KEY=
EMBEDDING_MODEL=
VECTOR_DB_URL=
VECTOR_DB_API_KEY=
MAX_DOCUMENT_BYTES=1000000
MAX_DOCUMENT_CHARACTERS=20000
REQUEST_TIMEOUT_MS=8000
```

Values belong only in the backend/secrets. Without configuration, the local adapters remain active and the UI identifies the simulated mode.

## Examples

Input: `What is the deadline for requesting vacation?`

Output: excerpt from the vacation policy, source `demo://hr/vacation-policy.md`, chunk, and score. A question without evidence returns `I couldn't find sufficient context...`.

## Security and limits

- PDF up to 1 MB and 10 pages; documents up to 20,000 characters; up to 12 documents.
- HTTPS URLs only, without credentials, with an 8 s timeout and a CORS-compatible origin.
- Known prompt injection is detected and removed from the query; documents are treated as data.
- No user content is executed as code.
- In production: ACLs before retrieval, tenant filters, antivirus, DLP, and adversarial testing.

## Tests

```bash
bun test src/test/labs.test.ts
```

Cover stable chunking, relevant retrieval, fallback, injection, limits, citations, and metric regression. Add ACL tests when integrating multiple tenants.

## Observability and future costs

Measure ingestion/query latency, fallback rate, recall@k, citation coverage, and drift. Control costs with batch embeddings, hash-based caching, stable chunking, and reranking only the top candidates.

## Roadmap

- [ ] Real embeddings adapter with a versioned model.
- [ ] Vector store with tenant filters and authorization tests.
- [ ] Asynchronous queue for large files and OCR.
- [ ] Real reranker evaluated against a baseline.
- [ ] LLM with structured output and citation coverage.
- [ ] Larger evaluation set and continuous adversarial testing.
