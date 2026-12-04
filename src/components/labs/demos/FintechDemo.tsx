import { useLang } from "@/lib/i18n/use-lang";
import type { Lang } from "@/lib/i18n";
import { useState } from "react";
import { AlertTriangle, Gauge, Play, ShieldAlert } from "lucide-react";
import {
  scoreTransaction,
  transactionSchema,
  type RiskResult,
} from "@/lib/labs/engines";
import {
  DemoFrame,
  FieldLabel,
  inputClass,
  secondaryButtonClass,
} from "../LabUI";

const copy = {
  pt: {
    "Risk scoring workbench": "Risk scoring workbench",
    "Dados 100% sintéticos. Heurística educacional, sem aconselhamento financeiro ou uso em produção.":
      "Dados 100% sintéticos. Heurística educacional, sem aconselhamento financeiro ou uso em produção.",
    "“Block” e “allow” são apenas saídas didáticas. Nenhuma conta, pagamento ou serviço financeiro está conectado.":
      "“Block” e “allow” são apenas saídas didáticas. Nenhuma conta, pagamento ou serviço financeiro está conectado.",
    "Valor (BRL)": "Valor (BRL)",
    "Hora (0–23)": "Hora (0–23)",
    "Média histórica sintética": "Média histórica sintética",
    País: "País",
    BR: "BR",
    US: "US",
    PT: "PT",
    Outro: "Outro",
    Canal: "Canal",
    Online: "Online",
    Cartão: "Cartão",
    Transferência: "Transferência",
    "Transações na última hora": "Transações na última hora",
    "Calcular score": "Calcular score",
    "Carregar exemplo de baixo risco": "Carregar exemplo de baixo risco",
    "score / 100": "score / 100",
    "Por que esse score?": "Por que esse score?",
    "Nenhuma regra de risco foi acionada.":
      "Nenhuma regra de risco foi acionada.",
    "+": "+",
    "AUDIT ·": "AUDIT ·",
    score: "score",
    financeiro: "financeiro",
    "Valor igual ou superior a BRL 800.": "Valor igual ou superior a BRL 800.",
    "Horário entre 00h e 05h.": "Horário entre 00h e 05h.",
    "País fora da allowlist geográfica didática.":
      "País fora da allowlist geográfica didática.",
    "Canal online com valor elevado.": "Canal online com valor elevado.",
    "Cinco ou mais transações na última hora.":
      "Cinco ou mais transações na última hora.",
    "Valor ": "Valor ",
    "× acima da média do perfil sintético.":
      "× acima da média do perfil sintético.",
    unusual_hour: "unusual_hour",
    unusual_country: "unusual_country",
    online_high_value: "online_high_value",
    velocity: "velocity",
    profile_deviation: "profile_deviation",
    high_amount: "high_amount",
    elevated_amount: "elevated_amount",
    allow: "allow",
    review: "review",
    block: "block",
    "Valor igual ou superior a BRL 2.000.":
      "Valor igual ou superior a BRL 2.000.",
    "/": "/",
    ")": ")",
    ":": ":",
    "%": "%",
    "[": "[",
    "]": "]",
    ms: "ms",
    "·": "·",
    "Número inválido.": "Número inválido.",
    "Deve ser um número inteiro.": "Deve ser um número inteiro.",
    "Valor abaixo do mínimo: ": "Valor abaixo do mínimo: ",
    "Valor acima do máximo: ": "Valor acima do máximo: ",
    "Valor inválido.": "Valor inválido.",
  },
  en: {
    "Risk scoring workbench": "Risk scoring workbench",
    "Dados 100% sintéticos. Heurística educacional, sem aconselhamento financeiro ou uso em produção.":
      "100% synthetic data. Educational heuristics, not financial advice or intended for production use.",
    "“Block” e “allow” são apenas saídas didáticas. Nenhuma conta, pagamento ou serviço financeiro está conectado.":
      "“Block” and “allow” are illustrative outputs only. No account, payment, or financial service is connected.",
    "Valor (BRL)": "Amount (BRL)",
    "Hora (0–23)": "Hour (0–23)",
    "Média histórica sintética": "Synthetic historical average",
    País: "Country",
    BR: "BR",
    US: "US",
    PT: "PT",
    Outro: "Other",
    Canal: "Channel",
    Online: "Online",
    Cartão: "Card",
    Transferência: "Transfer",
    "Transações na última hora": "Transactions in the last hour",
    "Calcular score": "Calculate score",
    "Carregar exemplo de baixo risco": "Load low-risk example",
    "score / 100": "score / 100",
    "Por que esse score?": "Why this score?",
    "Nenhuma regra de risco foi acionada.": "No risk rules were triggered.",
    "+": "+",
    "AUDIT ·": "AUDIT ·",
    score: "score",
    financeiro: "finance",
    "Valor igual ou superior a BRL 800.": "Amount of BRL 800 or more.",
    "Horário entre 00h e 05h.": "Time between midnight and 5 a.m.",
    "País fora da allowlist geográfica didática.":
      "Country outside the demo's geographic allowlist.",
    "Canal online com valor elevado.": "High-value online transaction.",
    "Cinco ou mais transações na última hora.":
      "Five or more transactions in the last hour.",
    "Valor ": "Amount ",
    "× acima da média do perfil sintético.": "× the synthetic profile average.",
    unusual_hour: "Unusual hour",
    unusual_country: "Unusual country",
    online_high_value: "High-value online transaction",
    velocity: "Transaction velocity",
    profile_deviation: "Profile deviation",
    high_amount: "High amount",
    elevated_amount: "Elevated amount",
    allow: "allow",
    review: "review",
    block: "block",
    "Valor igual ou superior a BRL 2.000.": "Amount of BRL 2,000 or more.",
    "/": "/",
    ")": ")",
    ":": ":",
    "%": "%",
    "[": "[",
    "]": "]",
    ms: "ms",
    "·": "·",
    "Número inválido.": "Invalid number.",
    "Deve ser um número inteiro.": "Must be a whole number.",
    "Valor abaixo do mínimo: ": "Value below the minimum: ",
    "Valor acima do máximo: ": "Value above the maximum: ",
    "Valor inválido.": "Invalid value.",
  },
  es: {
    "Risk scoring workbench": "Panel de evaluación de riesgo",
    "Dados 100% sintéticos. Heurística educacional, sem aconselhamento financeiro ou uso em produção.":
      "Datos 100 % sintéticos. Heurística educativa, sin asesoramiento financiero ni uso en producción.",
    "“Block” e “allow” são apenas saídas didáticas. Nenhuma conta, pagamento ou serviço financeiro está conectado.":
      "«Block» y «allow» son solo resultados didácticos. No hay ninguna cuenta, pago ni servicio financiero conectado.",
    "Valor (BRL)": "Importe (BRL)",
    "Hora (0–23)": "Hora (0–23)",
    "Média histórica sintética": "Media histórica sintética",
    País: "País",
    BR: "BR",
    US: "US",
    PT: "PT",
    Outro: "Otro",
    Canal: "Canal",
    Online: "En línea",
    Cartão: "Tarjeta",
    Transferência: "Transferencia",
    "Transações na última hora": "Transacciones en la última hora",
    "Calcular score": "Calcular puntuación",
    "Carregar exemplo de baixo risco": "Cargar ejemplo de bajo riesgo",
    "score / 100": "puntuación / 100",
    "Por que esse score?": "¿Por qué esta puntuación?",
    "Nenhuma regra de risco foi acionada.":
      "No se activó ninguna regla de riesgo.",
    "+": "+",
    "AUDIT ·": "AUDITORÍA ·",
    score: "puntuación",
    financeiro: "finanzas",
    "Valor igual ou superior a BRL 800.": "Importe igual o superior a 800 BRL.",
    "Horário entre 00h e 05h.": "Hora entre las 00:00 y las 05:00.",
    "País fora da allowlist geográfica didática.":
      "País fuera de la lista geográfica permitida de la demostración.",
    "Canal online com valor elevado.":
      "Transacción en línea de importe elevado.",
    "Cinco ou mais transações na última hora.":
      "Cinco o más transacciones en la última hora.",
    "Valor ": "Importe ",
    "× acima da média do perfil sintético.": "× la media del perfil sintético.",
    unusual_hour: "Hora inusual",
    unusual_country: "País inusual",
    online_high_value: "Transacción en línea de importe elevado",
    velocity: "Frecuencia de transacciones",
    profile_deviation: "Desviación del perfil",
    high_amount: "Importe alto",
    elevated_amount: "Importe elevado",
    allow: "permitir",
    review: "revisar",
    block: "bloquear",
    "Valor igual ou superior a BRL 2.000.":
      "Importe igual o superior a 2.000 BRL.",
    "/": "/",
    ")": ")",
    ":": ":",
    "%": "%",
    "[": "[",
    "]": "]",
    ms: "ms",
    "·": "·",
    "Número inválido.": "Número no válido.",
    "Deve ser um número inteiro.": "Debe ser un número entero.",
    "Valor abaixo do mínimo: ": "Valor inferior al mínimo: ",
    "Valor acima do máximo: ": "Valor superior al máximo: ",
    "Valor inválido.": "Valor no válido.",
  },
} satisfies Record<Lang, Record<string, string>>;

export function FintechDemo() {
  const { lang } = useLang();
  const t = copy[lang];
  const tr = (value: string): string => {
    const messages: Readonly<Record<string, string>> = t;
    const exact = messages[value];
    if (exact !== undefined) return exact;
    // Translate known dynamic message fragments; preserve unknown text verbatim.
    return Object.entries(messages)
      .filter(
        ([key]) =>
          key.startsWith(" ") ||
          key.endsWith(" ") ||
          key.endsWith("=") ||
          key.startsWith("×") ||
          key.startsWith(";") ||
          key.startsWith(". O site"),
      )
      .sort(([a], [b]) => b.length - a.length)
      .reduce(
        (text, [key, translated]) => text.split(key).join(translated),
        value,
      );
  };

  const [amount, setAmount] = useState("2450");
  const [hour, setHour] = useState("3");
  const [country, setCountry] = useState<"BR" | "US" | "PT" | "OTHER">("BR");
  const [channel, setChannel] = useState<"online" | "card" | "transfer">(
    "online",
  );
  const [velocity, setVelocity] = useState("5");
  const [averageAmount, setAverageAmount] = useState("180");
  const [result, setResult] = useState<RiskResult | null>(null);
  const [error, setError] = useState("");

  const validationMessage = (issue: import("zod").ZodIssue): string => {
    if (lang === "pt") return issue.message;
    if (issue.code === "too_small")
      return t["Valor abaixo do mínimo: "] + String(issue.minimum);
    if (issue.code === "too_big")
      return t["Valor acima do máximo: "] + String(issue.maximum);
    if (issue.code === "invalid_type")
      return issue.expected === "integer"
        ? t["Deve ser um número inteiro."]
        : t["Número inválido."];
    return t["Valor inválido."];
  };

  const calculate = () => {
    const parsed = transactionSchema.safeParse({
      amount,
      hour,
      country,
      channel,
      velocity,
      averageAmount,
    });
    if (!parsed.success) {
      setError(
        parsed.error.issues
          .map(
            (issue) => `${issue.path.join(".")}: ${validationMessage(issue)}`,
          )
          .join(" · "),
      );
      setResult(null);
      return;
    }
    setError("");
    setResult(scoreTransaction(parsed.data));
  };

  const lowRisk = () => {
    setAmount("120");
    setHour("14");
    setCountry("BR");
    setChannel("card");
    setVelocity("1");
    setAverageAmount("150");
    setResult(null);
    setError("");
  };

  return (
    <DemoFrame
      title={t["Risk scoring workbench"]}
      description={
        t[
          "Dados 100% sintéticos. Heurística educacional, sem aconselhamento financeiro ou uso em produção."
        ]
      }
    >
      <div className="mb-6 flex gap-3 rounded-xl border border-accent/30 bg-accent/5 p-4 text-sm text-muted-foreground">
        <AlertTriangle className="h-5 w-5 shrink-0 text-accent" />
        <p>
          {
            t[
              "“Block” e “allow” são apenas saídas didáticas. Nenhuma conta, pagamento ou serviço financeiro está conectado."
            ]
          }
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <FieldLabel htmlFor="risk-amount">{t["Valor (BRL)"]}</FieldLabel>
          <input
            id="risk-amount"
            type="number"
            min="0.01"
            max="1000000"
            step="0.01"
            className={inputClass}
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </div>
        <div>
          <FieldLabel htmlFor="risk-hour">{t["Hora (0–23)"]}</FieldLabel>
          <input
            id="risk-hour"
            type="number"
            min="0"
            max="23"
            className={inputClass}
            value={hour}
            onChange={(event) => setHour(event.target.value)}
          />
        </div>
        <div>
          <FieldLabel htmlFor="risk-average">
            {t["Média histórica sintética"]}
          </FieldLabel>
          <input
            id="risk-average"
            type="number"
            min="0"
            max="1000000"
            className={inputClass}
            value={averageAmount}
            onChange={(event) => setAverageAmount(event.target.value)}
          />
        </div>
        <div>
          <FieldLabel htmlFor="risk-country">{t["País"]}</FieldLabel>
          <select
            id="risk-country"
            className={inputClass}
            value={country}
            onChange={(event) =>
              setCountry(event.target.value as typeof country)
            }
          >
            <option value="BR">{t["BR"]}</option>
            <option value="US">{t["US"]}</option>
            <option value="PT">{t["PT"]}</option>
            <option value="OTHER">{t["Outro"]}</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="risk-channel">{t["Canal"]}</FieldLabel>
          <select
            id="risk-channel"
            className={inputClass}
            value={channel}
            onChange={(event) =>
              setChannel(event.target.value as typeof channel)
            }
          >
            <option value="online">{t["Online"]}</option>
            <option value="card">{t["Cartão"]}</option>
            <option value="transfer">{t["Transferência"]}</option>
          </select>
        </div>
        <div>
          <FieldLabel htmlFor="risk-velocity">
            {t["Transações na última hora"]}
          </FieldLabel>
          <input
            id="risk-velocity"
            type="number"
            min="0"
            max="100"
            className={inputClass}
            value={velocity}
            onChange={(event) => setVelocity(event.target.value)}
          />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={calculate}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          <Play className="h-4 w-4" /> {t["Calcular score"]}
        </button>
        <button
          type="button"
          onClick={lowRisk}
          className={secondaryButtonClass}
        >
          {t["Carregar exemplo de baixo risco"]}
        </button>
      </div>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-accent/40 p-3 font-mono text-xs text-accent"
        >
          {tr(error)}
        </p>
      )}
      {result && (
        <div
          className="mt-7 grid gap-5 lg:grid-cols-[0.65fr_1.35fr]"
          aria-live="polite"
        >
          <div className="rounded-2xl border border-border bg-background p-6 text-center">
            <Gauge className="mx-auto h-6 w-6 text-primary" />
            <p className="mt-3 font-display text-6xl font-extrabold text-primary">
              {result.score}
            </p>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {t["score / 100"]}
            </p>
            <p
              className={`mx-auto mt-4 w-fit rounded-full px-4 py-2 font-mono text-xs uppercase ${result.decision === "allow" ? "bg-primary/15 text-primary" : "bg-accent/15 text-accent"}`}
            >
              {tr(result.decision)}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-5">
            <h3 className="flex items-center gap-2 font-display font-bold">
              <ShieldAlert className="h-4 w-4 text-primary" />{" "}
              {t["Por que esse score?"]}
            </h3>
            {result.factors.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                {t["Nenhuma regra de risco foi acionada."]}
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {result.factors.map((factor) => (
                  <li
                    key={tr(factor.name)}
                    className="flex gap-4 rounded-xl border border-border p-3"
                  >
                    <span className="font-display text-xl font-bold text-accent">
                      {t["+"]}
                      {factor.points}
                    </span>
                    <div>
                      <p className="font-mono text-xs">{tr(factor.name)}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {tr(factor.explanation)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 break-all border-t border-border pt-4 font-mono text-[10px] text-muted-foreground">
              {t["AUDIT ·"]} {result.audit}
            </p>
          </div>
        </div>
      )}
    </DemoFrame>
  );
}
