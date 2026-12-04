# Flujo de soporte con LangChain / LangGraph

Laboratorio original de clasificación de solicitudes de soporte con estado tipado, enrutamiento condicional, llamadas simuladas a tools, reintentos, human-in-the-loop, logs y límite de pasos. Esta demo está implementada como una máquina de estados TypeScript; **LangChain/LangGraph no están instalados y no se llama a ningún modelo**.

## Estado

- Demo funcional: clasificación local, rutas, adaptadores de tools, reintentos y aprobación/rechazo.
- Simulado: clasificador, tools, estado y envío final.
- Integración pendiente: LangGraph, LangChain, LLM, checkpoint duradero y sistemas de soporte.

## Dónde ayudan los frameworks

LangChain estandariza modelos, salida estructurada y tools. LangGraph ofrece estado, checkpoints, interrupciones y grafos con ciclos controlados. Para una secuencia breve y determinista, las funciones TypeScript directas suelen ser más sencillas, económicas y fáciles de probar.

## Arquitectura

```text
ticket -> typed state -> classify -> conditional route
                                      |
                          tool call + bounded retry
                                      |
                                   draft
                                      |
                         WAITING_APPROVAL human gate
                              /               \
                         approved           rejected
                              |
                    no external send in demo
```

## Decisiones y compromisos

- Estado explícito: facilita la reanudación y la inspección, pero requiere esquema y versionado.
- Máximo de ocho pasos: evita bucles; los flujos reales también necesitan límites de tiempo/tokens.
- Human gate: reduce el riesgo de acciones prematuras, pero añade latencia operativa.
- Reglas locales: reproducibles y gratuitas; no miden la calidad de un LLM.

## Estructura sugerida

```text
src/
  graph/{state,nodes,edges,limits}.ts
  nodes/{classify,route,tool,draft,human-gate}.ts
  adapters/{model,knowledge-base,status-service}.ts
  checkpoints/store.ts
  components/WorkflowDemo.tsx
tests/{workflow-routing,workflow-limits,human-gate}.test.ts
.env.example
```

## Configuración local

```bash
bun install
bun run dev
bun test
```

La demo básica no requiere credenciales.

## `.env.example` — integración futura

```dotenv
# Solo backend/secretos.
LLM_API_KEY=
LLM_MODEL=
LANGGRAPH_CHECKPOINT_URL=
SUPPORT_API_URL=
SUPPORT_API_TOKEN=
WORKFLOW_MAX_STEPS=8
WORKFLOW_MAX_TOOL_CALLS=3
WORKFLOW_TIMEOUT_MS=15000
```

## Ejemplo

Entrada: `API devuelve 500 tras el despliegue; el error comenzó hace 20 minutos.`

Salida: `classify -> incident_path -> tool_call -> draft -> WAITING_APPROVAL`. La aprobación solo actualiza el estado local; no se realiza ningún envío externo.

## Fallos y seguridad

- Solicitud vacía: `INVALID_TICKET`.
- Fallo transitorio: se registra un reintento.
- Límite: `STEP_LIMIT` tras ocho pasos.
- Rechazo humano: estado `rejected`, sin efecto externo.
- Las entradas se limitan a 1.000 caracteres y no se ejecutan como código.
- Producción: tools con privilegios mínimos, checkpoints cifrados, redacción y aprobación persistida con la identidad del revisor.

## Pruebas

Cubrir clasificación por categoría, ruta, reintento único, límite de pasos, aprobación y rechazo. Al añadir un LLM, probar la salida estructurada, el fallback de parsing y el coste/latencia por ruta.

## Hoja de ruta

- [ ] Adaptador LangGraph real con pruebas de paridad frente a la máquina local.
- [ ] Checkpoints duraderos y reanudación tras recargar.
- [ ] Salida estructurada con modelo configurable.
- [ ] Aprobación persistida y firmada por el revisor.
- [ ] Trazabilidad de nodos, modelos y tools.
