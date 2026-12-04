# MCP Operations Server

An original lab for a read-only MCP contract for querying orders, inventory, and service status. The portfolio runs a **local simulator** of the validation and policy core; it does not expose a remote MCP server.

## Status

- Functional demo: tools, resources, prompts, scopes, allowlist, timeout, and auditing.
- Simulated: transport, caller identity, and operations data.
- Integration pending: MCP server, OAuth, downstream APIs, and audit storage.
- Contains no real destructive operations.

## Concepts

- **MCP client:** discovers capabilities and sends calls.
- **MCP server:** publishes contracts and applies authentication/authorization.
- **Tools:** operations with validated arguments and possible effects.
- **Resources:** addressable data for reading.
- **Prompts:** reusable templates; they do not grant permissions.

## Architecture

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

## Stack and trade-offs

TypeScript and Zod keep the contract aligned at compile time and runtime. Schemas duplicate some typing, but are essential for external inputs. The synchronous core is easy to test; a remote adapter must preserve the same policies and add real cancellation.

## Suggested structure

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

## Local setup

```bash
bun install
bun run dev
bun test
```

The demo requires no credentials. Data is held in memory and is 100% fictitious.

## `.env.example` — future integration only

```dotenv
# Backend/secrets only; never use VITE_ for private values.
OAUTH_ISSUER=
OAUTH_AUDIENCE=
OPERATIONS_API_URL=
OPERATIONS_API_TOKEN=
MCP_TIMEOUT_MS=500
MCP_RATE_LIMIT_PER_MINUTE=30
AUDIT_RETENTION_DAYS=30
```

## Call example

```json
{ "tool": "get_order", "arguments": { "orderId": "ORD-1001" }, "scopes": ["read:orders"] }
```

```json
{ "data": { "id": "ORD-1001", "status": "shipped", "total": 249.9, "currency": "BRL" } }
```

Structured failures: `FORBIDDEN`, `INVALID_ARGUMENTS`, `NOT_ALLOWED`, `NOT_FOUND`, and `TIMEOUT`.

## Security

- Only three read-only tools are on the allowlist.
- Scopes `read:orders`, `read:inventory`, and `read:services` are checked by the executor.
- Arguments are validated before the handler; timeout is bounded between 50 and 2000 ms.
- Logs contain no tokens or sensitive payloads.
- Production requires signed identity, resource-level authorization, rate limiting, and confused-deputy defenses.

## Tests

Cover success for each tool, missing scope, invalid argument, unknown tool, not found, timeout, and audit-log redaction. Also test that no write handler can be registered accidentally on the allowlist.

## Observability

Propagate a correlation ID, measure latency/errors per tool, and alert on increased denials. Apply retention and redaction to auditing.

## Roadmap

- [ ] Adapter using the MCP SDK and HTTP/SSE or stdio transport.
- [ ] OAuth with audience validation and backend-verified scopes.
- [ ] Rate limiting per caller and resource-level authorization.
- [ ] Append-only auditing and per-tool metrics.
- [ ] Contract tests with real MCP clients.
