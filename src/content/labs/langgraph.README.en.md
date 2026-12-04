# LangChain / LangGraph Support Workflow

An original support-triage lab with typed state, conditional routing, simulated tool calling, retry, human-in-the-loop, logs, and a step limit. This demo is implemented as a TypeScript state machine; **LangChain/LangGraph are not installed and no models are called**.

## Status

- Functional demo: local classification, routes, tool adapters, retry, and approval/rejection.
- Simulated: classifier, tools, state, and final submission.
- Integration pending: LangGraph, LangChain, LLM, durable checkpoint, and support systems.

## Where the frameworks help

LangChain standardizes models, structured output, and tools. LangGraph provides state, checkpoints, interruptions, and graphs with controlled cycles. For a short, deterministic sequence, direct TypeScript functions are often simpler, cheaper, and easier to test.

## Architecture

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

## Decisions and trade-offs

- Explicit state: simplifies resumption and inspection, but requires schema and versioning.
- Maximum of eight steps: prevents loops; real workflows also need time/token limits.
- Human gate: reduces the risk of premature actions, while adding operational latency.
- Local rules: reproducible and free; they do not measure LLM quality.

## Suggested structure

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

## Local setup

```bash
bun install
bun run dev
bun test
```

No credentials are needed for the basic demo.

## `.env.example` — future integration

```dotenv
# Backend/secrets only.
LLM_API_KEY=
LLM_MODEL=
LANGGRAPH_CHECKPOINT_URL=
SUPPORT_API_URL=
SUPPORT_API_TOKEN=
WORKFLOW_MAX_STEPS=8
WORKFLOW_MAX_TOOL_CALLS=3
WORKFLOW_TIMEOUT_MS=15000
```

## Example

Input: `API returning 500 after deploy; the error started 20 minutes ago.`

Output: `classify -> incident_path -> tool_call -> draft -> WAITING_APPROVAL`. Approval only updates local state; nothing is sent externally.

## Failures and security

- Empty ticket: `INVALID_TICKET`.
- Transient failure: one retry is recorded.
- Limit: `STEP_LIMIT` after eight steps.
- Human rejection: state `rejected`, with no external effect.
- Inputs are limited to 1,000 characters and are not executed as code.
- Production: least-privilege tools, encrypted checkpoints, redaction, and approval persisted with reviewer identity.

## Tests

Cover classification by category, route, single retry, step limit, approval, and rejection. When adding an LLM, test structured output, parsing fallback, and cost/latency per path.

## Roadmap

- [ ] Real LangGraph adapter with parity tests against the local state machine.
- [ ] Durable checkpoints and resumption after reload.
- [ ] Structured output with a configurable model.
- [ ] Approval persisted and signed by the reviewer.
- [ ] Tracing of nodes, models, and tools.
