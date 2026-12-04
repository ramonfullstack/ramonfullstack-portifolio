import type { LabProject } from "@/lib/labs/data";

export const labsEn: LabProject[] = [
  {
    "slug": "rag",
    "index": "01",
    "title": "Enterprise RAG Knowledge Assistant",
    "shortTitle": "RAG Knowledge Assistant",
    "englishTitle": "Enterprise RAG Knowledge Assistant",
    "tagline": "Traceable answers, hybrid retrieval, and safe refusal.",
    "description": "A knowledge assistant with local document ingestion, chunking, metadata, deterministic lexical and vector search, reranking, and citations. Answers are extractive: this demo makes no LLM calls.",
    "businessValue": "Reduces time spent searching internal knowledge bases and makes the source of every answer auditable. This lab demonstrates retrieval, evaluation, and security boundaries before connecting external models and infrastructure.",
    "status": "Demo funcional",
    "mode": "Simulado",
    "integrationNote": "Local hash embeddings and extractive answers. LLM, external embeddings, and vector database integration is pending.",
    "stack": [
      "TypeScript",
      "React",
      "PDF.js",
      "Hybrid Retrieval",
      "Hash Embeddings",
      "Adapters"
    ],
    "architecture": [
      {
        "name": "Sources",
        "detail": "Demo corpus, Markdown, text, PDF, or a public URL with CORS"
      },
      {
        "name": "Ingestion",
        "detail": "Limits, parsing, normalization, chunks, and metadata"
      },
      {
        "name": "Indexes",
        "detail": "Local hash vectors + in-memory lexical tokens"
      },
      {
        "name": "Retrieval",
        "detail": "Hybrid fusion, top-k, reranking, and threshold"
      },
      {
        "name": "Answer",
        "detail": "Grounded extraction, citations, or fallback"
      },
      {
        "name": "Evaluation",
        "detail": "Precision@k and recall@k on labeled cases"
      }
    ],
    "decisions": [
      {
        "title": "Hybrid retrieval",
        "decision": "Combines cosine similarity with lexical overlap and allows fusion to be disabled.",
        "tradeoff": "Hash vectors are instructional and do not capture semantics like trained embeddings; the benefits are zero dependencies and reproducibility."
      },
      {
        "title": "Extractive answers",
        "decision": "Returns the retrieved passage with its source instead of generating free-form text.",
        "tradeoff": "Less fluent, but eliminates generative hallucination in the demo and makes grounding verifiable."
      },
      {
        "title": "Defense in depth",
        "decision": "Detects injection instructions, treats documents as data, and requires a minimum score.",
        "tradeoff": "Rules mitigate known attacks but do not replace isolation, policies, and continuous adversarial testing."
      }
    ],
    "exampleInput": "Question: What is the deadline for requesting time off? · topK=3 · hybrid search enabled",
    "exampleOutput": "Extractive answer + citation [1] from the time-off policy + score and retrieved chunk.",
    "failures": [
      {
        "scenario": "Question without supporting context",
        "behavior": "Explicit fallback: “I couldn't find enough context”; no answer is fabricated."
      },
      {
        "scenario": "Prompt injection",
        "behavior": "The instruction is flagged and removed from the query; document content never becomes an executable command."
      },
      {
        "scenario": "Invalid PDF, URL without CORS, or oversized payload",
        "behavior": "Ingestion stops with a readable error; limits of 1 MB, 10 pages, and 20,000 characters."
      }
    ],
    "deepDive": [
      {
        "title": "Scalability",
        "text": "In production, ingestion and indexing would be asynchronous, using object storage, a queue, versioned embeddings, and an ANN index. The local adapter keeps this replacement separate from the UI and retrieval contract."
      },
      {
        "title": "Security",
        "text": "Content is untrusted data. A real implementation needs per-chunk ACLs, tenant filters applied before retrieval, DLP, file scanning, and adversarial evaluation. No received text is executed as code."
      },
      {
        "title": "Costs",
        "text": "The largest real-world costs would be embeddings, generation tokens, and vector storage. Hash-based caching, batching, stable chunking, and reranking only the best candidates reduce spending."
      },
      {
        "title": "Observability",
        "text": "Recommended metrics: per-stage latency, fallback rate, recall@k, citation coverage, and corpus drift. The demo exposes scores and local evaluation without sending telemetry."
      }
    ],
    "interview": [
      {
        "question": "Why combine vector search and keyword search?",
        "answer": "Keyword search preserves exact terms, acronyms, and identifiers; vectors help with paraphrases. Fusion reduces blind spots but requires score normalization and evaluation against a labeled dataset."
      },
      {
        "question": "How would you evaluate a RAG system beyond how its answers look?",
        "answer": "I would evaluate retrieval and generation separately. For retrieval, I would measure precision@k, recall@k, and MRR; for answers, faithfulness, citation coverage, and correct refusal rate, using domain-specific datasets and regression tests."
      },
      {
        "question": "How do you handle prompt injection in documents?",
        "answer": "Documents are data, never privileged instructions. I apply ACLs, sanitization, separation of instructions from context, least-privilege tools, allowlists, and adversarial tests. I do not rely solely on a prompt telling the model to ignore attacks."
      },
      {
        "question": "When should the system refuse to answer?",
        "answer": "When the score and coverage fall below the validated threshold, when access to sources is not authorized, or when evidence conflicts. The threshold should be calibrated to the domain's cost of false positives."
      }
    ]
  },
  {
    "slug": "mcp",
    "index": "02",
    "title": "MCP Operations Server",
    "shortTitle": "MCP Operations Server",
    "englishTitle": "MCP Operations Server",
    "tagline": "Typed tools, scopes, and auditing without destructive operations.",
    "description": "A local simulator of an MCP server contract with tools, resources, and prompts. Queries fictional orders, inventory, and service statuses with validation, scopes, an allowlist, timeouts, and an audit trail.",
    "businessValue": "Shows how to expose internal operations to agents with explicit authorization boundaries and predictable contracts, without turning a model into a privileged user.",
    "status": "Demo funcional",
    "mode": "Simulado",
    "integrationNote": "The MCP executor and transport are simulated in the browser. Remote MCP server and OAuth identity integration is pending.",
    "stack": [
      "TypeScript",
      "Zod",
      "MCP Concepts",
      "Scopes",
      "Audit Log",
      "Timeouts"
    ],
    "architecture": [
      {
        "name": "MCP Client",
        "detail": "Selects a tool/resource and sends arguments"
      },
      {
        "name": "Schema",
        "detail": "Zod validation and an operation allowlist"
      },
      {
        "name": "Policy",
        "detail": "Scopes: read:orders, read:inventory, and read:services"
      },
      {
        "name": "Timeout",
        "detail": "Execution budget and structured errors"
      },
      {
        "name": "Tools",
        "detail": "Orders, inventory, and health checks with fictional data"
      },
      {
        "name": "Auditing",
        "detail": "Actor, operation, result, and duration"
      }
    ],
    "decisions": [
      {
        "title": "Least privilege",
        "decision": "Each tool requires a specific scope, and only read-only operations are allowlisted.",
        "tradeoff": "More initial configuration, but a smaller blast radius and easier access reviews."
      },
      {
        "title": "Contract before execution",
        "decision": "Arguments pass through Zod before reaching the handler.",
        "tradeoff": "Duplicates some static typing in runtime schemas, which is necessary because external input is untrusted."
      },
      {
        "title": "Isolated transport",
        "decision": "The demo runs the same policy core locally without advertising a nonexistent remote endpoint.",
        "tradeoff": "Does not demonstrate network interoperability; that step requires the real MCP adapter and a separate deployment."
      }
    ],
    "exampleInput": "get_order · { orderId: \"ORD-1001\" } · scope read:orders",
    "exampleOutput": "{ id, customer, status, total, currency } + ALLOW event in the audit log.",
    "failures": [
      {
        "scenario": "Missing scope",
        "behavior": "FORBIDDEN before the handler runs; no data is returned."
      },
      {
        "scenario": "Invalid argument or tool not on the allowlist",
        "behavior": "INVALID_ARGUMENTS or NOT_ALLOWED with safe error details."
      },
      {
        "scenario": "Timeout or order not found",
        "behavior": "TIMEOUT or NOT_FOUND; the failure is also recorded in the audit log."
      }
    ],
    "deepDive": [
      {
        "title": "Client × server × tools × resources",
        "text": "The client discovers and invokes capabilities; the server hosts the contract and enforces policies. Tools are actions with arguments; resources expose addressable data; prompts are reusable templates. An LLM can choose a call, but it does not determine authorization."
      },
      {
        "title": "Scalability",
        "text": "Remote handlers should be stateless, with per-call authentication, per-consumer limits, caching only for authorized data, and bounded connections to internal systems."
      },
      {
        "title": "Security and costs",
        "text": "Scopes are necessary but not sufficient: production requires verified identity, per-resource authorization, confused deputy protection, rate limiting, and redaction. Costs come from downstream calls and logs, controlled through quotas and retention."
      },
      {
        "title": "Observability",
        "text": "Auditing records metadata, not secrets. Correlating MCP calls with internal systems, per-tool metrics, and denial rates helps detect abuse and regressions."
      }
    ],
    "interview": [
      {
        "question": "What is the difference between an MCP tool and a resource?",
        "answer": "A tool represents an invocable operation with a schema and potential effects; a resource represents addressable content for reading. In practice, both need authorization, but tools require extra care around side effects and idempotency."
      },
      {
        "question": "Where should authorization live?",
        "answer": "On the server and, when needed, in the downstream domain as well. The client can hide tools for UX purposes, but that is not security. Every call must validate identity, scope, and resource access."
      },
      {
        "question": "How do you prevent destructive operations?",
        "answer": "An allowlist of read-only tools, no write credentials, restrictive schemas, and backend policies. This lab has no write handler; removing a scope in the UI is not the primary defense."
      },
      {
        "question": "Why validate with Zod if the project uses TypeScript?",
        "answer": "TypeScript disappears at runtime and does not validate external JSON. Zod validates the boundary and generates types aligned with the contract, reducing divergence between compile time and runtime."
      }
    ]
  },
  {
    "slug": "pipeline",
    "index": "03",
    "title": "AI Data Pipeline / Document Intelligence",
    "shortTitle": "AI Document Pipeline",
    "englishTitle": "AI Data Pipeline / Document Intelligence",
    "tagline": "Observable asynchronous ingestion, idempotency, checkpoints, and DLQ.",
    "description": "A local pipeline with a simulated queue, validation, normalization, deduplication, enrichment, classification, in-memory persistence, and a DLQ. The UI runs batches and injects failures to demonstrate retries, backoff, and reprocessing.",
    "businessValue": "Makes document processing reproducible and recoverable, reducing duplication and silent record loss in data and AI workflows.",
    "status": "Demo funcional",
    "mode": "Simulado",
    "integrationNote": "The queue, classification, and storage run in memory. Integration with workers, a broker, a classification model, and a persistent database is pending.",
    "stack": [
      "TypeScript",
      "Async Jobs",
      "Idempotency",
      "Retry + Backoff",
      "DLQ",
      "Tracing"
    ],
    "architecture": [
      {
        "name": "Input",
        "detail": "Synthetic documents with an external ID and payload"
      },
      {
        "name": "Validate",
        "detail": "Schema, size, and required fields"
      },
      {
        "name": "Normalize",
        "detail": "Text, dates, and idempotency hash"
      },
      {
        "name": "Enrich + Classify",
        "detail": "Local category and entity rules"
      },
      {
        "name": "Persist",
        "detail": "In-memory checkpoints and deduplication"
      },
      {
        "name": "Retry / DLQ",
        "detail": "Backoff, correlation ID, and reprocessing"
      }
    ],
    "decisions": [
      {
        "title": "Key-based idempotency",
        "decision": "externalId + normalized content form the key; completed duplicates are not persisted again.",
        "tradeoff": "The key must be stable; legitimate version changes require explicit versioning."
      },
      {
        "title": "Selective retries",
        "decision": "Only transient failures are retried with backoff; validation errors go straight to the DLQ.",
        "tradeoff": "Correct error classification is essential to avoid retrying permanent failures."
      },
      {
        "title": "Per-stage checkpoints",
        "decision": "Completed state is retained so reprocessing does not repeat valid work.",
        "tradeoff": "More state to manage; production requires a transaction/outbox to keep state consistent with side effects."
      }
    ],
    "exampleInput": "Batch of 6 synthetic documents · 1 duplicate · transient failure on document DOC-003",
    "exampleOutput": "Per-stage events, latency/throughput metrics, 1 duplicate, and an item recovered after a retry.",
    "failures": [
      {
        "scenario": "Invalid document",
        "behavior": "Goes straight to the DLQ with a correlation ID and reason; it can be corrected and reprocessed."
      },
      {
        "scenario": "Transient timeout",
        "behavior": "Up to two retries with 120 ms × 2^n backoff in the demo."
      },
      {
        "scenario": "Duplicate",
        "behavior": "Marked as duplicate without being persisted again."
      }
    ],
    "deepDive": [
      {
        "title": "Scalability",
        "text": "In production, tenant/key-based partitions, consumers with bounded concurrency, backpressure, and transactional storage replace the local queue. The DLQ needs a retention policy and controlled replay."
      },
      {
        "title": "Security",
        "text": "Document payloads require encryption, tenant isolation, PII redaction in logs, and quotas. The demo uses only synthetic data and does not send files to third parties."
      },
      {
        "title": "Costs",
        "text": "Deduplication before enrichment avoids duplicate spending. Batching, adaptive concurrency, and checkpoint retention help manage compute and storage costs."
      },
      {
        "title": "Observability",
        "text": "A correlation ID follows every attempt; metrics include throughput, cumulative latency, retries, duplicates, and DLQ entries. In production, distributed traces connect the queue, workers, and persistence."
      }
    ],
    "interview": [
      {
        "question": "How do you guarantee exactly-once processing?",
        "answer": "End-to-end exactly-once processing is generally not guaranteed; systems are designed for at-least-once delivery with idempotent consumers, stable keys, and transactions/outbox. The observed effect becomes effectively once-only."
      },
      {
        "question": "When should an item go to the DLQ?",
        "answer": "After retries for transient errors are exhausted, or immediately for permanent errors such as an invalid schema. The DLQ must preserve the payload, reason, attempts, and correlation ID for safe replay."
      },
      {
        "question": "Do checkpoints eliminate duplicates?",
        "answer": "Not on their own. They prevent completed stages from being repeated; deduplication needs an idempotency key and an atomic write at the destination to handle crashes between stages."
      },
      {
        "question": "How do you control backpressure?",
        "answer": "By limiting in-flight jobs, concurrency, and batch size; pausing consumption when internal queues grow; and monitoring lag. Retries need jitter to avoid synchronized retry storms."
      }
    ]
  },
  {
    "slug": "langgraph",
    "index": "04",
    "title": "LangChain / LangGraph Workflow",
    "shortTitle": "LangGraph Support Workflow",
    "englishTitle": "LangChain / LangGraph Workflow",
    "tagline": "Typed state, conditional routing, and human approval.",
    "description": "A local stateful technical triage workflow with typed state, category-based routing, simulated tool calling, retries, a step limit, and human approval before the final response. It neither imports LangChain nor calls an LLM.",
    "businessValue": "Demonstrates when explicit graphs help control AI workflows with decisions, interruptions, and traceability, rather than hiding rules in one long prompt.",
    "status": "Demo funcional",
    "mode": "Simulado",
    "integrationNote": "Classification and tools are deterministic. Integration with LangGraph, LangChain, and real models is pending.",
    "stack": [
      "TypeScript",
      "State Machine",
      "Conditional Routing",
      "HITL",
      "Tool Adapters",
      "Step Logs"
    ],
    "architecture": [
      {
        "name": "Typed State",
        "detail": "Ticket, category, context, risk, retries, and approval"
      },
      {
        "name": "Classify",
        "detail": "Local rules stand in for the LLM adapter"
      },
      {
        "name": "Route",
        "detail": "Billing, incident, or general question"
      },
      {
        "name": "Tools",
        "detail": "KB and status service with restricted contracts"
      },
      {
        "name": "Human Gate",
        "detail": "Pauses to approve or edit the response"
      },
      {
        "name": "Finalize",
        "detail": "Limits, logs, and auditable output"
      }
    ],
    "decisions": [
      {
        "title": "Explicit graph",
        "decision": "Every transition updates a known state and emits a log, with a maximum of eight steps.",
        "tradeoff": "More ceremony than a linear function, but easier resumption, inspection, and human-in-the-loop control."
      },
      {
        "title": "Swappable LLM",
        "decision": "The classifier uses a local rule to make behavior reproducible.",
        "tradeoff": "Does not demonstrate model quality or LangGraph integration; it demonstrates the state machine and its boundaries."
      },
      {
        "title": "Human-in-the-loop",
        "decision": "The response awaits human approval before finalization.",
        "tradeoff": "Adds latency and human effort, which is appropriate when the cost of an error exceeds the cost of review."
      }
    ],
    "exampleInput": "Ticket: “API returning 500 after deployment; errors started 20 minutes ago.”",
    "exampleOutput": "classify → route:incident → get_service_status → draft → WAITING_APPROVAL → approved.",
    "failures": [
      {
        "scenario": "Tool failure",
        "behavior": "One local retry; if the failure persists, the workflow records degraded operation and does not fabricate a status."
      },
      {
        "scenario": "Execution limit",
        "behavior": "STEP_LIMIT prevents loops and returns the state for investigation."
      },
      {
        "scenario": "Human rejection",
        "behavior": "The draft goes back for revision; nothing is sent externally."
      }
    ],
    "deepDive": [
      {
        "title": "Where LangChain helps",
        "text": "It standardizes model adapters, tools, and structured output; LangGraph adds state, checkpoints, and interruptions. For simple deterministic rules, plain TypeScript functions are smaller, easier to test, and have fewer dependencies."
      },
      {
        "title": "Scalability",
        "text": "Real workflows need durable checkpoints, asynchronous execution, per-node idempotency, and per-tenant limits. Human gates should not keep HTTP connections open."
      },
      {
        "title": "Security and costs",
        "text": "Tools use least privilege and validated inputs; prompts and outputs are not commands. Token, step, and tool-call limits prevent expensive loops. This demo incurs no external costs."
      },
      {
        "title": "Observability",
        "text": "Every transition records the node, a state summary, duration, and attempt. In production, traces connect the model and tools, with sensitive data redacted."
      }
    ],
    "interview": [
      {
        "question": "When is LangGraph better than a function?",
        "answer": "When there is durable state, controlled cycles, multiple paths, retries, or human pauses. For a short deterministic sequence, a plain function is usually simpler and more observable."
      },
      {
        "question": "How do you prevent infinite loops in agents?",
        "answer": "Step, token, and time budgets; per-tool counters; explicit terminal conditions; checkpoints; and idempotency. The supervisor should not trust the model to decide when to stop."
      },
      {
        "question": "What should go into graph state?",
        "answer": "Only the data needed for transitions and resumption, with a versioned schema. I avoid unnecessary blobs and secrets; external references can replace large payloads."
      },
      {
        "question": "Why human-in-the-loop?",
        "answer": "For high-impact or low-confidence actions. Approval should be persisted as an event with the reviewer's identity and draft version, not as a volatile boolean in memory."
      }
    ]
  },
  {
    "slug": "fintech",
    "index": "05",
    "title": "FinTech Risk & Transaction Intelligence",
    "shortTitle": "FinTech Risk Intelligence",
    "englishTitle": "FinTech Risk & Transaction Intelligence",
    "tagline": "Explainable rules, anomalies, and a synthetic audit trail.",
    "description": "A local scoring engine for entirely synthetic transactions. Combines deterministic rules, deviation from historical profiles, per-factor explanations, alerts, and audit events. It is neither financial advice nor a production system.",
    "businessValue": "Demonstrates how to turn risk signals into reviewable decisions with explainability and auditing, without presenting an instructional heuristic as a validated financial model.",
    "status": "Demo funcional",
    "mode": "Simulado",
    "integrationNote": "Local rules and deviation from the mean. Integration with a feature store, a validated model, streaming, and case management is pending.",
    "stack": [
      "TypeScript",
      "Rules Engine",
      "Profile Deviation",
      "Explainability",
      "Risk Score",
      "Audit Trail"
    ],
    "architecture": [
      {
        "name": "Transactions",
        "detail": "Synthetic events with amount, country, channel, and time"
      },
      {
        "name": "Validation",
        "detail": "Limits and schema checked before scoring"
      },
      {
        "name": "Features",
        "detail": "Amount, profile deviation, country, channel, and velocity"
      },
      {
        "name": "Rules + Anomaly",
        "detail": "Additive score and explainable factors"
      },
      {
        "name": "Decision",
        "detail": "Illustrative allow, review, or block decision"
      },
      {
        "name": "Audit",
        "detail": "Rule version, inputs, and explanation"
      }
    ],
    "decisions": [
      {
        "title": "Explainability first",
        "decision": "Every point in the score comes from a named rule or a visible statistical deviation.",
        "tradeoff": "The model is simple and does not represent real-world performance; in exchange, every decision is reproducible and testable."
      },
      {
        "title": "Explicit thresholds",
        "decision": "0–39 allow, 40–69 review, and 70–100 block in this lab.",
        "tradeoff": "Real thresholds require validation against error costs, fairness, drift, and regulatory policy."
      },
      {
        "title": "No real autonomous decisions",
        "decision": "The output is for demonstration only and does not block funds or accounts.",
        "tradeoff": "Does not evaluate financial integration; keeps the lab safe and transparent about its scope."
      }
    ],
    "exampleInput": "BRL 2,450 · country BR · online channel · 03:00 · 5 transactions in the last hour · average BRL 180",
    "exampleOutput": "High score with “amount,” “time,” “velocity,” and “profile deviation” factors; review/block decision and audit event.",
    "failures": [
      {
        "scenario": "Invalid amount or data",
        "behavior": "Validation prevents scoring and identifies the invalid field."
      },
      {
        "scenario": "Profile with no history",
        "behavior": "Statistical deviation is omitted; available rules remain explicit."
      },
      {
        "scenario": "Intermediate score",
        "behavior": "Review rather than an extreme decision, with all factors provided for an analyst."
      }
    ],
    "deepDive": [
      {
        "title": "Scalability",
        "text": "A real architecture would use event streaming, a feature store consistent between training and serving, windowed aggregations, and low latency. Models and rules would be versioned with replay and shadow evaluation."
      },
      {
        "title": "Security and ethics",
        "text": "Financial data requires minimization, encryption, RBAC, and controlled retention. Fairness, explainability, and the ability to challenge decisions must be part of the design; the demo uses no real people or transactions."
      },
      {
        "title": "Costs",
        "text": "The main costs are real-time features, event storage, and human review. Inexpensive rules can filter cases before more costly models, provided the impact on recall is measured."
      },
      {
        "title": "Observability",
        "text": "Beyond latency and errors, monitor alert rate, score distribution, drift, false positives, and review time. The audit trail retains the rule version and factors without exposing data beyond the demo."
      }
    ],
    "interview": [
      {
        "question": "Rules or machine learning?",
        "answer": "Rules are useful for known policies and explainability; ML captures more complex patterns. Real systems often combine both, with temporal validation, drift monitoring, and the ability to perform audited overrides."
      },
      {
        "question": "How do you choose the threshold?",
        "answer": "Based on the asymmetric costs of false positives and false negatives, review capacity, and regulatory constraints. I evaluate precision/recall curves across segments and time periods, not just accuracy."
      },
      {
        "question": "Why is accuracy dangerous in fraud detection?",
        "answer": "With highly imbalanced classes, always predicting “legitimate” can yield high accuracy and zero fraud recall. I use PR-AUC, recall at a given FPR, financial cost, and segment-level analysis."
      },
      {
        "question": "How do you prevent data leakage?",
        "answer": "Use only information available at decision time, temporal splits, point-in-time-correct features, and a review of aggregates. Any data from after the transaction contaminates the evaluation."
      }
    ]
  }
];
