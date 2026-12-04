# Asistente de conocimiento RAG empresarial

Laboratorio original de generación aumentada por recuperación (Retrieval-Augmented Generation) con un corpus público de demostración, ingesta local, búsqueda híbrida, citas y evaluación de recuperación. Esta versión del portafolio usa embeddings hash y respuestas extractivas: **no llama a ningún LLM, servicio de embeddings ni base de datos vectorial**.

## Estado

- Demo funcional en el navegador.
- Simulado: embeddings deterministas, índice en memoria y generación extractiva.
- Integración pendiente: LLM, embeddings externos, vector DB y ACL por tenant.
- No es un sistema utilizado por clientes ni una afirmación de despliegue en producción.

## Problema y valor

Buscar conocimiento interno requiere más que un cuadro de texto: las respuestas necesitan evidencias, abstenerse cuando falta contexto y permitir una evaluación repetible. Este laboratorio hace visibles y comprobables esos límites.

## Arquitectura

```text
PDF / Markdown / TXT / URL pública CORS / corpus demo
                         |
                  límites + parsing
                         |
              normalizar + dividir en chunks + metadatos
                         |
              vectores hash locales + tokens
                         |
            vector + palabras clave -> rerank -> top-k
                         |
          respuesta extractiva + citas O fallback
                         |
             precision@k / recall@k local
```

## Stack y decisiones

- TypeScript/React: la interfaz y el motor comparten contratos tipados.
- PDF.js: extracción de texto en el navegador, sin subirlo a terceros.
- Embeddings hash: reproducibles y gratuitos; no representan embeddings semánticos reales.
- Recuperación híbrida: los términos exactos y los vectores se complementan; las puntuaciones requieren calibración.
- Respuestas extractivas: menos fluidas que las de un LLM, pero verificables y sin alucinaciones generativas.

## Estructura sugerida para un repositorio independiente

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

## Configuración local

Requisitos previos: Node.js 20+ y Bun.

```bash
bun install
bun run dev
bun test
```

La demo básica no necesita variables de entorno ni credenciales.

## `.env.example` — integraciones futuras, todas opcionales

```dotenv
# Nunca expongas estos valores con el prefijo VITE_ ni en el navegador.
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

Los valores deben permanecer únicamente en el backend/secretos. Sin configuración, los adaptadores locales siguen activos y la interfaz indica el modo simulado.

## Ejemplos

Entrada: `¿Cuál es el plazo para solicitar vacaciones?`

Salida: fragmento de la política de vacaciones, fuente `demo://hr/vacation-policy.md`, chunk y puntuación. Una pregunta sin evidencias devuelve `No encontré contexto suficiente...`.

## Seguridad y límites

- PDF de hasta 1 MB y 10 páginas; documentos de hasta 20.000 caracteres; hasta 12 documentos.
- Solo URL HTTPS, sin credenciales, con timeout de 8 s y origen compatible con CORS.
- Se detectan y eliminan de la consulta las inyecciones de prompt conocidas; los documentos se tratan como datos.
- No se ejecuta como código ningún contenido del usuario.
- En producción: ACL antes de la recuperación, filtros por tenant, antivirus, DLP y pruebas adversariales.

## Pruebas

```bash
bun test src/test/labs.test.ts
```

Cubrir división estable en chunks, recuperación pertinente, fallback, inyección, límites, citas y regresión de métricas. Añadir pruebas de ACL al integrar varios tenants.

## Observabilidad y costes futuros

Medir latencia de ingesta/consulta, tasa de fallback, recall@k, cobertura de citas y drift. Controlar costes mediante embeddings por lotes, caché por hash, división estable en chunks y reranking solo de los candidatos principales.

## Hoja de ruta

- [ ] Adaptador de embeddings reales con modelo versionado.
- [ ] Vector store con filtros por tenant y pruebas de autorización.
- [ ] Cola asíncrona para archivos grandes y OCR.
- [ ] Reranker real evaluado frente a una línea base.
- [ ] LLM con salida estructurada y cobertura de citas.
- [ ] Conjunto de evaluación más amplio y pruebas adversariales continuas.
