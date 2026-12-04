# Enterprise RAG Knowledge Assistant

Lab autoral de Retrieval-Augmented Generation com corpus público de demonstração, ingestão local, busca híbrida, citações e avaliação de retrieval. A versão deste portfólio usa embeddings hash e resposta extractiva: **não chama LLM, serviço de embeddings ou vector database**.

## Status

- Demo funcional no browser.
- Simulado: embeddings determinísticos, índice em memória e geração extractiva.
- Integração pendente: LLM, embeddings externos, vector DB e ACL por tenant.
- Não é um sistema usado por clientes nem uma alegação de deploy em produção.

## Problema e valor

Buscar conhecimento interno exige mais do que uma caixa de texto: respostas precisam de evidências, recusa quando não há contexto e avaliação repetível. O lab torna essas fronteiras visíveis e testáveis.

## Arquitetura

```text
PDF / Markdown / TXT / URL pública CORS / corpus demo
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
             precision@k / recall@k local
```

## Stack e decisões

- TypeScript/React: UI e motor compartilham contratos tipados.
- PDF.js: extração de texto no browser, sem upload para terceiros.
- Hash embeddings: reproduzíveis e gratuitos; não representam embeddings semânticos reais.
- Hybrid retrieval: termos exatos e vetores se complementam; scores exigem calibração.
- Resposta extractiva: menos fluente que LLM, mas verificável e sem alucinação generativa.

## Estrutura sugerida para um repositório standalone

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

## Setup local

Pré-requisito: Node.js 20+ e Bun.

```bash
bun install
bun run dev
bun test
```

A demo básica não precisa de variáveis de ambiente nem credenciais.

## `.env.example` — integrações futuras, todas opcionais

```dotenv
# Nunca exponha estes valores com prefixo VITE_ ou no browser.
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

Os valores ficam somente no backend/secrets. Sem configuração, os adapters locais continuam ativos e a UI identifica o modo simulado.

## Exemplos

Entrada: `Qual é o prazo para solicitar férias?`

Saída: trecho da política de férias, fonte `demo://rh/politica-de-ferias.md`, chunk e score. Pergunta sem evidência retorna `Não encontrei contexto suficiente...`.

## Segurança e limites

- PDF até 1 MB e 10 páginas; documentos até 20 mil caracteres; até 12 documentos.
- URL apenas HTTPS, sem credenciais, timeout de 8 s e origem compatível com CORS.
- Prompt injection conhecido é detectado e removido da query; documentos são tratados como dados.
- Nenhum conteúdo de usuário é executado como código.
- Em produção: ACL antes do retrieval, tenant filters, antivírus, DLP e testes adversariais.

## Testes

```bash
bun test src/test/labs.test.ts
```

Cobrir: chunking estável, retrieval relevante, fallback, injection, limites, citações e regressão das métricas. Adicionar testes de ACL ao integrar múltiplos tenants.

## Observabilidade e custos futuros

Medir latência de ingestão/query, taxa de fallback, recall@k, cobertura de citações e drift. Controlar custo com batch embeddings, cache por hash, chunking estável e reranking somente dos candidatos principais.

## Roadmap

- [ ] Adapter de embeddings reais com modelo versionado.
- [ ] Vector store com filtros de tenant e testes de autorização.
- [ ] Fila assíncrona para arquivos grandes e OCR.
- [ ] Reranker real avaliado contra baseline.
- [ ] LLM com structured output e cobertura de citações.
- [ ] Conjunto de avaliação maior e testes adversariais contínuos.
