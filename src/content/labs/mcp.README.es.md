# Servidor de operaciones MCP

Laboratorio original de un contrato MCP de solo lectura para consultar pedidos, inventario y estado del servicio. El portafolio ejecuta un **simulador local** del núcleo de validación y políticas; no expone un servidor MCP remoto.

## Estado

- Demo funcional: tools, resources, prompts, scopes, allowlist, timeout y auditoría.
- Simulado: transporte, identidad del caller y datos de operaciones.
- Integración pendiente: servidor MCP, OAuth, API downstream y almacenamiento de auditoría.
- No contiene operaciones destructivas reales.

## Conceptos

- **Cliente MCP:** descubre capacidades y envía llamadas.
- **Servidor MCP:** publica contratos y aplica autenticación/autorización.
- **Tools:** operaciones con argumentos validados y posibles efectos.
- **Resources:** datos direccionables para lectura.
- **Prompts:** plantillas reutilizables; no conceden permisos.

## Arquitectura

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

## Stack y compromisos

TypeScript y Zod mantienen alineado el contrato en compilación y ejecución. Los esquemas duplican parte del tipado, pero son indispensables para entradas externas. El núcleo síncrono facilita las pruebas; un adaptador remoto debe conservar las mismas políticas y añadir cancelación real.

## Estructura sugerida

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

## Configuración local

```bash
bun install
bun run dev
bun test
```

La demo no requiere credenciales. Los datos se mantienen en memoria y son 100 % ficticios.

## `.env.example` — solo para integración futura

```dotenv
# Solo backend/secretos; nunca uses VITE_ para valores privados.
OAUTH_ISSUER=
OAUTH_AUDIENCE=
OPERATIONS_API_URL=
OPERATIONS_API_TOKEN=
MCP_TIMEOUT_MS=500
MCP_RATE_LIMIT_PER_MINUTE=30
AUDIT_RETENTION_DAYS=30
```

## Ejemplo de llamada

```json
{ "tool": "get_order", "arguments": { "orderId": "ORD-1001" }, "scopes": ["read:orders"] }
```

```json
{ "data": { "id": "ORD-1001", "status": "shipped", "total": 249.9, "currency": "BRL" } }
```

Errores estructurados: `FORBIDDEN`, `INVALID_ARGUMENTS`, `NOT_ALLOWED`, `NOT_FOUND` y `TIMEOUT`.

## Seguridad

- Solo hay tres tools de solo lectura en la allowlist.
- El executor verifica los scopes `read:orders`, `read:inventory` y `read:services`.
- Los argumentos se validan antes del handler; el timeout está limitado entre 50 y 2000 ms.
- Los logs no contienen tokens ni cargas sensibles.
- Producción requiere identidad firmada, autorización por recurso, limitación de tasa y defensa contra confused deputy.

## Pruebas

Cubrir éxito por tool, ausencia de scope, argumento inválido, tool desconocida, not found, timeout y redacción del audit log. Comprobar también que ningún handler de escritura pueda registrarse accidentalmente en la allowlist.

## Observabilidad

Propagar un ID de correlación, medir latencia/errores por tool y alertar ante un aumento de denegaciones. Aplicar retención y redacción a la auditoría.

## Hoja de ruta

- [ ] Adaptador con el SDK MCP y transporte HTTP/SSE o stdio.
- [ ] OAuth con validación de audience y scopes verificados en el backend.
- [ ] Limitación de tasa por caller y autorización por recurso.
- [ ] Auditoría append-only y métricas por tool.
- [ ] Pruebas de contrato con clientes MCP reales.
