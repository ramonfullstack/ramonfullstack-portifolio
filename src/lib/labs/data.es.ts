import type { LabProject } from "@/lib/labs/data";

export const labsEs: LabProject[] = [
  {
    "slug": "rag",
    "index": "01",
    "title": "Enterprise RAG Knowledge Assistant",
    "shortTitle": "RAG Knowledge Assistant",
    "englishTitle": "Enterprise RAG Knowledge Assistant",
    "tagline": "Respuestas trazables, retrieval híbrido y rechazo seguro.",
    "description": "Asistente de conocimiento con ingesta local de documentos, chunking, metadatos, búsqueda léxica y vectorial determinista, reranking y citas. La respuesta es extractiva: no se llama a ningún LLM en esta demo.",
    "businessValue": "Reduce el tiempo de búsqueda en bases internas y permite auditar el origen de cada respuesta. El lab demuestra los límites del retrieval, la evaluación y la seguridad antes de conectar modelos e infraestructura externos.",
    "status": "Demo funcional",
    "mode": "Simulado",
    "integrationNote": "Embeddings hash y respuesta extractiva locales. LLM, embeddings externos y base de datos vectorial: integración pendiente.",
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
        "name": "Fuentes",
        "detail": "Corpus de demo, Markdown, texto, PDF o URL pública con CORS"
      },
      {
        "name": "Ingesta",
        "detail": "Límites, parsing, normalización, chunks y metadatos"
      },
      {
        "name": "Índices",
        "detail": "Vectores hash locales + tokens léxicos en memoria"
      },
      {
        "name": "Retrieval",
        "detail": "Fusión híbrida, top-k, reranking y threshold"
      },
      {
        "name": "Respuesta",
        "detail": "Extracción fundamentada, citas o fallback"
      },
      {
        "name": "Evaluación",
        "detail": "Precision@k y recall@k en casos etiquetados"
      }
    ],
    "decisions": [
      {
        "title": "Retrieval híbrido",
        "decision": "Combina similitud del coseno con coincidencia léxica y permite desactivar la fusión.",
        "tradeoff": "Los vectores hash son didácticos y no capturan la semántica como los embeddings entrenados; la ventaja es no tener dependencias y ofrecer reproducibilidad."
      },
      {
        "title": "Respuesta extractiva",
        "decision": "Devuelve el fragmento recuperado con su fuente en lugar de generar texto libre.",
        "tradeoff": "Menos fluidez, pero elimina las alucinaciones generativas en la demo y permite verificar el fundamento de la respuesta."
      },
      {
        "title": "Defensa en capas",
        "decision": "Detecta instrucciones de injection, trata los documentos como datos y exige un score mínimo.",
        "tradeoff": "Las reglas reducen los ataques conocidos, pero no sustituyen el aislamiento, las políticas ni las pruebas adversariales continuas."
      }
    ],
    "exampleInput": "Pregunta: ¿Cuál es el plazo para solicitar vacaciones? · topK=3 · búsqueda híbrida activa",
    "exampleOutput": "Respuesta extractiva + cita [1] de la política de vacaciones + score y chunk recuperado.",
    "failures": [
      {
        "scenario": "Pregunta sin contexto",
        "behavior": "Fallback explícito: “No encontré suficiente contexto”; no se inventa ninguna respuesta."
      },
      {
        "scenario": "Prompt injection",
        "behavior": "La instrucción se marca y se elimina de la consulta; el contenido documental nunca se convierte en un comando ejecutable."
      },
      {
        "scenario": "PDF inválido, URL sin CORS o payload grande",
        "behavior": "Ingesta cancelada con un error comprensible; límites de 1 MB, 10 páginas y 20 mil caracteres."
      }
    ],
    "deepDive": [
      {
        "title": "Escalabilidad",
        "text": "En producción, la ingesta y la indexación serían asíncronas, con object storage, cola, embeddings versionados e índice ANN. El adapter local aísla esta sustitución de la UI y del contrato de retrieval."
      },
      {
        "title": "Seguridad",
        "text": "El contenido es un dato no confiable. Una versión real necesita ACL por chunk, filtros de tenant antes del retrieval, DLP, análisis de archivos y evaluación adversarial. Ningún texto recibido se ejecuta como código."
      },
      {
        "title": "Costos",
        "text": "Los mayores costos reales serían los embeddings, los tokens de generación y el almacenamiento vectorial. El caché por hash, el batching, el chunking estable y el reranking solo de los mejores candidatos reducen el gasto."
      },
      {
        "title": "Observabilidad",
        "text": "Métricas recomendadas: latencia por etapa, tasa de fallback, recall@k, cobertura de citas y drift del corpus. La demo muestra scores y evaluación local, sin enviar telemetría."
      }
    ],
    "interview": [
      {
        "question": "¿Por qué combinar búsqueda vectorial y keyword?",
        "answer": "Keyword preserva términos exactos, siglas e identificadores; los vectores ayudan con las paráfrasis. La fusión reduce los puntos ciegos, pero exige normalización de scores y evaluación con un conjunto etiquetado."
      },
      {
        "question": "¿Cómo evaluarías un RAG más allá de la apariencia de la respuesta?",
        "answer": "Separaría retrieval y generación. Mediría precision@k, recall@k y MRR en el retrieval; después, faithfulness, cobertura de citas y tasa de rechazo correcto en la respuesta, con conjuntos por dominio y pruebas de regresión."
      },
      {
        "question": "¿Cómo manejar el prompt injection en documentos?",
        "answer": "Los documentos son datos, nunca instrucciones privilegiadas. Aplico ACL, sanitización, separación de instrucciones y contexto, herramientas con privilegios mínimos, allowlists y pruebas adversariales. No dependo únicamente de un prompt que indique ignorar ataques."
      },
      {
        "question": "¿Cuándo debe el sistema rechazar una respuesta?",
        "answer": "Cuando el score y la cobertura no alcanzan el threshold validado, cuando no hay permiso sobre las fuentes o cuando las evidencias son contradictorias. El threshold debe calibrarse según el costo de los falsos positivos del dominio."
      }
    ]
  },
  {
    "slug": "mcp",
    "index": "02",
    "title": "MCP Operations Server",
    "shortTitle": "MCP Operations Server",
    "englishTitle": "MCP Operations Server",
    "tagline": "Herramientas tipadas, scopes y auditoría sin operaciones destructivas.",
    "description": "Simulador local del contrato de un servidor MCP con tools, resources y prompts. Consulta pedidos, inventario y estados ficticios con validación, scopes, allowlist, timeout y registro de auditoría.",
    "businessValue": "Muestra cómo exponer operaciones internas a agentes con límites explícitos de autorización y contratos predecibles, sin convertir un modelo en un usuario privilegiado.",
    "status": "Demo funcional",
    "mode": "Simulado",
    "integrationNote": "El ejecutor y el transporte MCP se simulan en el navegador. Servidor MCP remoto e identidad OAuth: integración pendiente.",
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
        "name": "Cliente MCP",
        "detail": "Selecciona tool/resource y envía argumentos"
      },
      {
        "name": "Schema",
        "detail": "Validación con Zod y allowlist de operaciones"
      },
      {
        "name": "Política",
        "detail": "Scopes read:orders, read:inventory y read:services"
      },
      {
        "name": "Timeout",
        "detail": "Presupuesto de ejecución y errores estructurados"
      },
      {
        "name": "Tools",
        "detail": "Pedidos, inventario y estado de salud con datos ficticios"
      },
      {
        "name": "Auditoría",
        "detail": "Actor, operación, resultado y duración"
      }
    ],
    "decisions": [
      {
        "title": "Mínimo privilegio",
        "decision": "Cada tool exige un scope específico y solo las operaciones read-only están en la allowlist.",
        "tradeoff": "Requiere más configuración inicial, pero reduce el blast radius y facilita la revisión de accesos."
      },
      {
        "title": "Contrato antes de la ejecución",
        "decision": "Los argumentos pasan por Zod antes de llegar al handler.",
        "tradeoff": "Duplica parte del tipado estático en schemas de runtime, algo necesario porque la entrada externa no es confiable."
      },
      {
        "title": "Transporte aislado",
        "decision": "La demo ejecuta el mismo núcleo de políticas localmente, sin anunciar un endpoint remoto inexistente.",
        "tradeoff": "No demuestra interoperabilidad de red; esa etapa exige el adapter MCP real y una publicación independiente."
      }
    ],
    "exampleInput": "get_order · { orderId: \"ORD-1001\" } · scope read:orders",
    "exampleOutput": "{ id, customer, status, total, currency } + evento ALLOW en el audit log.",
    "failures": [
      {
        "scenario": "Scope ausente",
        "behavior": "FORBIDDEN antes del handler; no se devuelve ningún dato."
      },
      {
        "scenario": "Argumento inválido o tool fuera de la allowlist",
        "behavior": "INVALID_ARGUMENTS o NOT_ALLOWED con detalles seguros."
      },
      {
        "scenario": "Timeout o pedido inexistente",
        "behavior": "TIMEOUT o NOT_FOUND; el fallo también queda registrado en la auditoría."
      }
    ],
    "deepDive": [
      {
        "title": "Cliente × servidor × tools × resources",
        "text": "El cliente descubre e invoca capacidades; el servidor aloja el contrato y aplica políticas. Las tools son acciones con argumentos; los resources exponen datos direccionables; los prompts son plantillas reutilizables. Un LLM puede elegir una llamada, pero no define la autorización."
      },
      {
        "title": "Escalabilidad",
        "text": "Los handlers remotos deben ser stateless, con autenticación por llamada, límites por consumidor, caché solo para datos permitidos y conexiones limitadas a los sistemas internos."
      },
      {
        "title": "Seguridad y costos",
        "text": "Los scopes son necesarios, pero no suficientes: producción exige identidad verificada, autorización por recurso, protección contra confused deputy, rate limiting y redaction. Los costos provienen de llamadas downstream y logs, controlados mediante cuotas y retención."
      },
      {
        "title": "Observabilidad",
        "text": "La auditoría registra metadatos, no secretos. La correlación entre la llamada MCP y los sistemas internos, las métricas por tool y la tasa de denegación permiten detectar abusos y regresiones."
      }
    ],
    "interview": [
      {
        "question": "¿Cuál es la diferencia entre una tool y un resource de MCP?",
        "answer": "Una tool representa una operación invocable con schema y posibles efectos; un resource representa contenido direccionable para lectura. En la práctica, ambos necesitan autorización, pero las tools exigen especial cuidado con los efectos secundarios y la idempotencia."
      },
      {
        "question": "¿Dónde debe residir la autorización?",
        "answer": "En el servidor y también en el dominio downstream cuando sea necesario. El cliente puede ocultar herramientas por UX, pero eso no es seguridad. Cada llamada debe validar la identidad, el scope y el acceso al recurso."
      },
      {
        "question": "¿Cómo impedir operaciones destructivas?",
        "answer": "Allowlist de tools read-only, ausencia de credenciales de escritura, schemas restringidos y políticas en el backend. En este lab no existe un handler de escritura; quitar un scope en la UI no es la defensa principal."
      },
      {
        "question": "¿Por qué validar con Zod si el proyecto usa TypeScript?",
        "answer": "TypeScript desaparece en runtime y no valida JSON externo. Zod valida en el límite del sistema y genera tipos alineados con el contrato, reduciendo las divergencias entre compilación y ejecución."
      }
    ]
  },
  {
    "slug": "pipeline",
    "index": "03",
    "title": "AI Data Pipeline / Document Intelligence",
    "shortTitle": "AI Document Pipeline",
    "englishTitle": "AI Data Pipeline / Document Intelligence",
    "tagline": "Ingesta asíncrona, idempotencia, checkpoint y DLQ observables.",
    "description": "Pipeline local con cola simulada, validación, normalización, deduplicación, enriquecimiento, clasificación, persistencia en memoria y DLQ. La UI ejecuta lotes e inyecta fallos para demostrar retry, backoff y reprocesamiento.",
    "businessValue": "Hace que el procesamiento documental sea reproducible y recuperable, reduciendo la duplicación y la pérdida silenciosa de registros en flujos de datos e IA.",
    "status": "Demo funcional",
    "mode": "Simulado",
    "integrationNote": "La cola, la clasificación y el almacenamiento son en memoria. Workers, broker, modelo de clasificación y base de datos persistente: integración pendiente.",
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
        "name": "Entrada",
        "detail": "Documentos sintéticos con id externo y payload"
      },
      {
        "name": "Validación",
        "detail": "Schema, tamaño y campos obligatorios"
      },
      {
        "name": "Normalización",
        "detail": "Texto, fechas y hash de idempotencia"
      },
      {
        "name": "Enriquecimiento + clasificación",
        "detail": "Reglas locales de categoría y entidades"
      },
      {
        "name": "Persistencia",
        "detail": "Checkpoint y deduplicación en memoria"
      },
      {
        "name": "Retry / DLQ",
        "detail": "Backoff, correlation ID y reprocesamiento"
      }
    ],
    "decisions": [
      {
        "title": "Idempotencia por clave",
        "decision": "externalId + contenido normalizado forman la clave; los duplicados ya completados no se vuelven a persistir.",
        "tradeoff": "La clave debe ser estable; los cambios legítimos de versión exigen un versionado explícito."
      },
      {
        "title": "Retry selectivo",
        "decision": "Solo los fallos transitorios se reintentan con backoff; los errores de validación van directamente a la DLQ.",
        "tradeoff": "Clasificar correctamente los errores es esencial para no repetir fallos permanentes."
      },
      {
        "title": "Checkpoint por etapa",
        "decision": "Se conserva el estado completado para reprocesar sin repetir trabajo válido.",
        "tradeoff": "Más estado que gestionar; en producción exige una transacción/outbox para no divergir del efecto secundario."
      }
    ],
    "exampleInput": "Lote de 6 documentos sintéticos · 1 duplicado · fallo transitorio en el documento DOC-003",
    "exampleOutput": "Eventos por etapa, métricas de latencia/throughput, 1 duplicate y un elemento recuperado tras un retry.",
    "failures": [
      {
        "scenario": "Documento inválido",
        "behavior": "Va directamente a la DLQ con correlation ID y motivo; se puede corregir y reprocesar."
      },
      {
        "scenario": "Timeout transitorio",
        "behavior": "Hasta dos reintentos con backoff de 120 ms × 2^n en la demo."
      },
      {
        "scenario": "Duplicado",
        "behavior": "Se marca como duplicate sin volver a persistirlo."
      }
    ],
    "deepDive": [
      {
        "title": "Escalabilidad",
        "text": "En producción, las particiones por tenant/clave, los consumidores con concurrencia limitada, el backpressure y el almacenamiento transaccional sustituyen a la cola local. La DLQ necesita una política de retención y replay controlado."
      },
      {
        "title": "Seguridad",
        "text": "Los payloads documentales exigen cifrado, aislamiento por tenant, redaction de PII en los logs y cuotas. La demo usa solo datos sintéticos y no envía archivos a terceros."
      },
      {
        "title": "Costos",
        "text": "La deduplicación antes del enriquecimiento evita gastos duplicados. El batching, la concurrencia adaptativa y la retención de checkpoints ajustan el costo de cómputo y almacenamiento."
      },
      {
        "title": "Observabilidad",
        "text": "El correlation ID acompaña cada intento; las métricas incluyen throughput, latencia acumulada, retries, duplicados y DLQ. En producción, las trazas distribuidas conectan cola, workers y persistencia."
      }
    ],
    "interview": [
      {
        "question": "¿Cómo garantizar exactly-once?",
        "answer": "Normalmente no se garantiza exactly-once de extremo a extremo; se diseña at-least-once con consumidores idempotentes, claves estables y transacciones/outbox. El efecto observado resulta efectivamente único."
      },
      {
        "question": "¿Cuándo enviar a la DLQ?",
        "answer": "Tras agotar los retries de errores transitorios o inmediatamente ante errores permanentes como un schema inválido. La DLQ debe preservar el payload, el motivo, los intentos y el correlation ID para un replay seguro."
      },
      {
        "question": "¿El checkpoint elimina los duplicados?",
        "answer": "No por sí solo. Evita repetir etapas completadas; la deduplicación necesita una clave de idempotencia y una escritura atómica en el destino para cubrir caídas entre etapas."
      },
      {
        "question": "¿Cómo controlar el backpressure?",
        "answer": "Limitando los trabajos en curso, la concurrencia y el tamaño de lote; pausando el consumo cuando crecen las colas internas; y observando el lag. Los retries necesitan jitter para evitar una avalancha sincronizada."
      }
    ]
  },
  {
    "slug": "langgraph",
    "index": "04",
    "title": "LangChain / LangGraph Workflow",
    "shortTitle": "LangGraph Support Workflow",
    "englishTitle": "LangChain / LangGraph Workflow",
    "tagline": "Estado tipado, enrutamiento condicional y aprobación humana.",
    "description": "Workflow local con estado para la clasificación inicial de casos técnicos, con estado tipado, enrutamiento por categoría, tool calling simulado, retries, límite de pasos y aprobación humana antes de la respuesta final. No importa LangChain ni llama a un LLM.",
    "businessValue": "Demuestra cuándo los grafos explícitos ayudan a controlar flujos de IA con decisiones, interrupciones y trazabilidad, en lugar de esconder reglas en un prompt largo.",
    "status": "Demo funcional",
    "mode": "Simulado",
    "integrationNote": "La clasificación y las tools son deterministas. LangGraph, LangChain y modelos reales: integración pendiente.",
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
        "name": "Estado tipado",
        "detail": "Ticket, categoría, contexto, riesgo, retries y aprobación"
      },
      {
        "name": "Clasificación",
        "detail": "Las reglas locales sustituyen al adapter de LLM"
      },
      {
        "name": "Enrutamiento",
        "detail": "Facturación, incidente o consulta general"
      },
      {
        "name": "Tools",
        "detail": "KB y servicio de estado con contratos restringidos"
      },
      {
        "name": "Control humano",
        "detail": "Pausa para aprobar o editar la respuesta"
      },
      {
        "name": "Finalización",
        "detail": "Límites, logs y salida auditable"
      }
    ],
    "decisions": [
      {
        "title": "Grafo explícito",
        "decision": "Cada transición actualiza un estado conocido y emite un log, con un máximo de ocho pasos.",
        "tradeoff": "Más estructura que una función lineal, pero facilita la reanudación, la inspección y el human-in-the-loop."
      },
      {
        "title": "LLM intercambiable",
        "decision": "El clasificador es una regla local para que el comportamiento sea reproducible.",
        "tradeoff": "No demuestra calidad del modelo ni integración con LangGraph; demuestra la máquina de estados y sus límites."
      },
      {
        "title": "Human-in-the-loop",
        "decision": "La respuesta espera la aprobación humana antes de finalizar.",
        "tradeoff": "Añade latencia y trabajo humano, algo adecuado cuando el costo del error supera al de la revisión."
      }
    ],
    "exampleInput": "Ticket: “La API devuelve 500 tras el deploy; el error comenzó hace 20 minutos.”",
    "exampleOutput": "classify → route:incident → get_service_status → draft → WAITING_APPROVAL → approved.",
    "failures": [
      {
        "scenario": "Fallo de una tool",
        "behavior": "Un reintento local; si el fallo persiste, el flujo registra la degradación y no inventa un estado."
      },
      {
        "scenario": "Límite de ejecución",
        "behavior": "STEP_LIMIT impide los bucles y devuelve el estado para su investigación."
      },
      {
        "scenario": "Rechazo humano",
        "behavior": "El borrador vuelve a revisión; no se realiza ningún envío externo."
      }
    ],
    "deepDive": [
      {
        "title": "Dónde ayuda LangChain",
        "text": "Estandariza adapters de modelos, tools y salidas estructuradas; LangGraph añade estado, checkpoints e interrupciones. Para reglas deterministas simples, las funciones directas de TypeScript son más pequeñas, más fáciles de probar y tienen menos dependencias."
      },
      {
        "title": "Escalabilidad",
        "text": "Los workflows reales necesitan checkpoints duraderos, ejecución asíncrona, idempotencia por nodo y límites por tenant. Los controles humanos no deben mantener abiertas las conexiones HTTP."
      },
      {
        "title": "Seguridad y costos",
        "text": "Las tools usan privilegios mínimos y entradas validadas; los prompts y las salidas no son comandos. Los límites de tokens, pasos y tool calls evitan bucles costosos. Esta demo no genera costos externos."
      },
      {
        "title": "Observabilidad",
        "text": "Cada transición registra el nodo, el estado resumido, la duración y el intento. En producción, las trazas conectan el modelo y las tools, con redaction de datos sensibles."
      }
    ],
    "interview": [
      {
        "question": "¿Cuándo es LangGraph mejor que una función?",
        "answer": "Cuando hay estado duradero, ciclos controlados, múltiples caminos, retries o pausas humanas. Para una secuencia determinista corta, una función directa suele ser más simple y observable."
      },
      {
        "question": "¿Cómo evitar bucles infinitos en agentes?",
        "answer": "Presupuesto de pasos, tokens y tiempo; contadores por tool; condiciones terminales explícitas; checkpoints e idempotencia. El supervisor no debe confiar en el modelo para decidir cuándo detenerse."
      },
      {
        "question": "¿Qué debe incluirse en el estado del grafo?",
        "answer": "Solo los datos necesarios para las transiciones y la reanudación, con un schema versionado. Evito blobs innecesarios y secretos; las referencias externas pueden sustituir a los payloads grandes."
      },
      {
        "question": "¿Por qué human-in-the-loop?",
        "answer": "Para acciones de alto impacto o baja confianza. La aprobación debe persistirse como un evento, con identidad y versión del borrador, y no como un booleano volátil en memoria."
      }
    ]
  },
  {
    "slug": "fintech",
    "index": "05",
    "title": "FinTech Risk & Transaction Intelligence",
    "shortTitle": "FinTech Risk Intelligence",
    "englishTitle": "FinTech Risk & Transaction Intelligence",
    "tagline": "Reglas explicables, anomalías y registro de auditoría sintético.",
    "description": "Motor local de score para transacciones 100% sintéticas. Combina reglas deterministas, distancia respecto al perfil histórico, explicaciones por factor, alertas y eventos de auditoría. No es asesoramiento financiero ni un sistema de producción.",
    "businessValue": "Demuestra cómo transformar señales de riesgo en decisiones revisables, con explicabilidad y auditoría, sin presentar una heurística didáctica como un modelo financiero validado.",
    "status": "Demo funcional",
    "mode": "Simulado",
    "integrationNote": "Reglas y desviación respecto a la media locales. Feature store, modelo validado, streaming y gestión de casos: integración pendiente.",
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
        "name": "Transacciones",
        "detail": "Eventos sintéticos con importe, país, canal y hora"
      },
      {
        "name": "Validación",
        "detail": "Límites y schema antes del cálculo"
      },
      {
        "name": "Features",
        "detail": "Importe, desviación del perfil, país, canal y velocity"
      },
      {
        "name": "Reglas + anomalía",
        "detail": "Score aditivo y factores explicables"
      },
      {
        "name": "Decisión",
        "detail": "Allow, review o block con fines didácticos"
      },
      {
        "name": "Auditoría",
        "detail": "Versión de las reglas, entradas y explicación"
      }
    ],
    "decisions": [
      {
        "title": "Explicabilidad ante todo",
        "decision": "Cada punto del score proviene de una regla identificada por nombre o de una desviación estadística visible.",
        "tradeoff": "El modelo es simple y no representa el rendimiento real; a cambio, cada decisión es reproducible y se puede probar."
      },
      {
        "title": "Thresholds explícitos",
        "decision": "0–39 allow, 40–69 review y 70–100 block en este lab.",
        "tradeoff": "Los thresholds reales exigen validación según el costo del error, fairness, drift y política regulatoria."
      },
      {
        "title": "Sin decisiones autónomas reales",
        "decision": "La salida es solo demostrativa y no bloquea dinero ni cuentas.",
        "tradeoff": "No evalúa la integración financiera; mantiene el lab seguro y transparente respecto a su alcance."
      }
    ],
    "exampleInput": "BRL 2.450 · país BR · canal online · 03 h · 5 transacciones en la última hora · media de BRL 180",
    "exampleOutput": "Score alto con factores de “importe”, “hora”, “velocity” y “desviación del perfil”; decisión review/block y evento de auditoría.",
    "failures": [
      {
        "scenario": "Importe o datos inválidos",
        "behavior": "La validación impide el cálculo e identifica el campo inválido."
      },
      {
        "scenario": "Perfil sin historial",
        "behavior": "Se omite la desviación estadística; las reglas disponibles siguen siendo explícitas."
      },
      {
        "scenario": "Score intermedio",
        "behavior": "Review en lugar de una decisión extrema, con todos los factores disponibles para un analista."
      }
    ],
    "deepDive": [
      {
        "title": "Escalabilidad",
        "text": "Una arquitectura real usaría event streaming, un feature store consistente entre entrenamiento y serving, agregaciones por ventana y baja latencia. Los modelos y las reglas se versionarían con replay y shadow evaluation."
      },
      {
        "title": "Seguridad y ética",
        "text": "Los datos financieros exigen minimización, cifrado, RBAC y retención controlada. Fairness, explicabilidad y posibilidad de impugnar decisiones deben formar parte del diseño; la demo no usa personas ni transacciones reales."
      },
      {
        "title": "Costos",
        "text": "El costo principal está en las features en tiempo real, el almacenamiento de eventos y la revisión humana. Las reglas de bajo costo pueden filtrar casos antes de usar modelos más caros, siempre que se mida el impacto en recall."
      },
      {
        "title": "Observabilidad",
        "text": "Además de latencia y errores, se monitorean la tasa de alertas, la distribución del score, el drift, los falsos positivos y el tiempo de revisión. El registro conserva la versión de las reglas y los factores sin exponer datos más allá de la demo."
      }
    ],
    "interview": [
      {
        "question": "¿Reglas o machine learning?",
        "answer": "Las reglas son útiles para políticas conocidas y explicabilidad; ML captura patrones más complejos. Los sistemas reales suelen combinar ambos, con validación temporal, monitoreo de drift y posibilidad de override auditado."
      },
      {
        "question": "¿Cómo elegir el threshold?",
        "answer": "A partir del costo asimétrico de falsos positivos y negativos, la capacidad de revisión y las restricciones regulatorias. Evalúo curvas precision/recall por segmentos y períodos, no solo accuracy."
      },
      {
        "question": "¿Por qué es peligrosa la accuracy en fraude?",
        "answer": "Con clases muy desbalanceadas, predecir siempre “legítimo” puede dar una accuracy alta y un recall de fraude de cero. Uso PR-AUC, recall para un FPR dado, costo financiero y análisis por segmento."
      },
      {
        "question": "¿Cómo evitar el data leakage?",
        "answer": "Usar solo información disponible en el momento de la decisión, splits temporales, features point-in-time correct y revisión de agregados. Cualquier dato posterior a la transacción contamina la evaluación."
      }
    ]
  }
];
