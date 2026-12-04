# LangChain / LangGraph Support Workflow

Lab autoral de triagem de suporte com estado tipado, roteamento condicional, tool calling simulado, retry, human-in-the-loop, logs e limite de passos. A implementação desta demo é uma máquina de estados TypeScript; **LangChain/LangGraph não estão instalados nem modelos são chamados**.

## Status

- Demo funcional: classificação local, rotas, tool adapters, retry e aprovação/rejeição.
- Simulado: classificador, tools, estado e envio final.
- Integração pendente: LangGraph, LangChain, LLM, checkpoint durável e sistemas de suporte.

## Onde os frameworks ajudam

LangChain padroniza modelos, structured output e tools. LangGraph oferece estado, checkpoints, interrupções e grafos com ciclos controlados. Para uma sequência curta e determinística, funções TypeScript diretas costumam ser mais simples, baratas e testáveis.

## Arquitetura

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

## Decisões e trade-offs

- Estado explícito: facilita retomada e inspeção, mas exige schema e versionamento.
- Máximo de oito passos: previne loops; workflows reais também precisam limites de tempo/tokens.
- Human gate: reduz risco de ações prematuras, adicionando latência operacional.
- Regras locais: reproduzíveis, sem custo; não medem qualidade de um LLM.

## Estrutura sugerida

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

## Setup local

```bash
bun install
bun run dev
bun test
```

Sem credenciais para a demo básica.

## `.env.example` — integração futura

```dotenv
# Somente backend/secrets.
LLM_API_KEY=
LLM_MODEL=
LANGGRAPH_CHECKPOINT_URL=
SUPPORT_API_URL=
SUPPORT_API_TOKEN=
WORKFLOW_MAX_STEPS=8
WORKFLOW_MAX_TOOL_CALLS=3
WORKFLOW_TIMEOUT_MS=15000
```

## Exemplo

Entrada: `API retornando 500 após deploy; erro começou há 20 minutos.`

Saída: `classify -> incident_path -> tool_call -> draft -> WAITING_APPROVAL`. A aprovação apenas atualiza o estado local; nenhum envio externo é feito.

## Falhas e segurança

- Ticket vazio: `INVALID_TICKET`.
- Falha transitória: uma retry registrada.
- Limite: `STEP_LIMIT` após oito passos.
- Rejeição humana: estado `rejected`, sem efeito externo.
- Inputs são limitados a mil caracteres e não executados como código.
- Produção: tools com menor privilégio, checkpoints criptografados, redaction e aprovação persistida com identidade.

## Testes

Cobrir classificação por categoria, rota, retry único, limite de passos, aprovação e rejeição. Ao adicionar LLM, testar structured output, fallback de parsing e custo/latência por caminho.

## Roadmap

- [ ] Adapter LangGraph real com parity tests contra a máquina local.
- [ ] Checkpoints duráveis e retomada após reload.
- [ ] Structured output com modelo configurável.
- [ ] Aprovação persistida e assinada pelo revisor.
- [ ] Tracing de nodes, modelos e tools.
