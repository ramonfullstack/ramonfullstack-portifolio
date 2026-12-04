# MCP Operations Server

Lab autoral de um contrato MCP read-only para consultas de pedidos, estoque e status de serviço. O portfólio executa um **simulador local** do núcleo de validação e política; não expõe um servidor MCP remoto.

## Status

- Demo funcional: tools, resources, prompts, scopes, allowlist, timeout e auditoria.
- Simulado: transporte, identidade do caller e dados de operações.
- Integração pendente: servidor MCP, OAuth, downstream APIs e armazenamento de auditoria.
- Não contém operações destrutivas reais.

## Conceitos

- **MCP client:** descobre capacidades e envia chamadas.
- **MCP server:** publica contratos e aplica autenticação/autorização.
- **Tools:** operações com argumentos validados e possíveis efeitos.
- **Resources:** dados endereçáveis para leitura.
- **Prompts:** templates reutilizáveis; não concedem permissões.

## Arquitetura

```text
client -> tool name + JSON arguments + caller scopes
                      |
             allowlist + Zod schema
                      |
                 scope policy
                      |
              timeout + read-only tool
                      |
          structured response + audit event
```

## Stack e trade-offs

TypeScript e Zod mantêm o contrato alinhado entre compilação e runtime. Schemas duplicam parte da tipagem, mas são indispensáveis para entradas externas. O núcleo síncrono facilita testes; um adapter remoto deve preservar as mesmas políticas e adicionar cancelamento real.

## Estrutura sugerida

```text
src/
  mcp/server.ts
  mcp/tools/{get-order,check-inventory,get-service-status}.ts
  mcp/resources/{catalog,service-status}.ts
  mcp/prompts/incident-summary.ts
  security/{scopes,allowlist,rate-limit}.ts
  audit/redacted-logger.ts
  data/fictitious-operations.ts
tests/{mcp-policy,mcp-tools,mcp-security}.test.ts
.env.example
```

## Setup local

```bash
bun install
bun run dev
bun test
```

A demo não requer credenciais. Dados ficam em memória e são 100% fictícios.

## `.env.example` — somente para integração futura

```dotenv
# Backend/secrets apenas; nunca usar VITE_ para valores privados.
OAUTH_ISSUER=
OAUTH_AUDIENCE=
OPERATIONS_API_URL=
OPERATIONS_API_TOKEN=
MCP_TIMEOUT_MS=500
MCP_RATE_LIMIT_PER_MINUTE=30
AUDIT_RETENTION_DAYS=30
```

## Exemplos de chamada

```json
{ "tool": "get_order", "arguments": { "orderId": "ORD-1001" }, "scopes": ["read:orders"] }
```

```json
{ "data": { "id": "ORD-1001", "status": "shipped", "total": 249.9, "currency": "BRL" } }
```

Falhas estruturadas: `FORBIDDEN`, `INVALID_ARGUMENTS`, `NOT_ALLOWED`, `NOT_FOUND` e `TIMEOUT`.

## Segurança

- Somente três tools read-only na allowlist.
- Scopes `read:orders`, `read:inventory` e `read:services` são verificados no executor.
- Argumentos são validados antes do handler; timeout é bounded entre 50 e 2000 ms.
- Logs não contêm tokens nem payload sensível.
- Produção exige identidade assinada, autorização por recurso, rate limiting e defesa contra confused deputy.

## Testes

Cobrir sucesso por tool, ausência de scope, argumento inválido, tool desconhecida, not found, timeout e redaction do audit log. Testar também que nenhum handler de escrita pode ser registrado acidentalmente na allowlist.

## Observabilidade

Propagar correlation ID, medir latência/erros por tool e alertar sobre aumento de negações. Aplicar retenção e redaction à auditoria.

## Roadmap

- [ ] Adapter com SDK MCP e transporte HTTP/SSE ou stdio.
- [ ] OAuth com audience validation e scopes verificados no backend.
- [ ] Rate limit por caller e autorização por recurso.
- [ ] Auditoria append-only e métricas por tool.
- [ ] Contract tests com clients MCP reais.
