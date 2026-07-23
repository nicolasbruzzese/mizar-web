const DEFAULT_TARGET_URL = "http://localhost:3000";
const REQUEST_TIMEOUT_MS = 20_000;
const TONES = ["cercano", "directo", "mentor", "impulsor"];

function targetUrl() {
  const configured = process.env.TARGET_URL?.trim() || DEFAULT_TARGET_URL;
  const parsed = new URL(configured);
  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("TARGET_URL debe utilizar http o https.");
  }
  return parsed;
}

function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mentorRequest(message, communicationTone) {
  return {
    message,
    history: [],
    context: {
      profile: {
        firstName: "Usuario",
        communicationTone,
        businessName: "Negocio ficticio",
        industry: "Servicios",
        country: "Argentina",
        currency: "ARS",
        currencyLabel: "pesos argentinos",
        mainChallenge: "Flujo de caja",
      },
      progress: {
        diagnosticCompleted: false,
        currentLesson: "Cómo leer tu flujo de caja",
        completedLessons: [],
        completedDailyCards: [],
      },
    },
  };
}

async function requestJson(baseUrl, path, init) {
  const controller = new AbortController();
  const startedAt = performance.now();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(new URL(path, baseUrl), {
      ...init,
      signal: controller.signal,
    });
    let body = null;
    try {
      body = await response.json();
    } catch {
      // La forma de la respuesta se valida sin imprimir su contenido.
    }

    return {
      status: response.status,
      body,
      durationMs: Math.max(0, Math.round(performance.now() - startedAt)),
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

function validMentorResponse(result) {
  return (
    result.status === 200 &&
    isRecord(result.body) &&
    typeof result.body.message === "string" &&
    Boolean(result.body.message.trim()) &&
    (result.body.source === "ai" || result.body.source === "fallback") &&
    typeof result.body.durationMs === "number"
    && isRecord(result.body.diagnostics)
    && Array.isArray(result.body.diagnostics.selectedFragmentIds)
  );
}

function validHealthResponse(result) {
  return (
    result.status === 200 &&
    isRecord(result.body) &&
    typeof result.body.enabled === "boolean" &&
    typeof result.body.configured === "boolean" &&
    typeof result.body.model === "string" &&
    result.body.fallbackAvailable === true
  );
}

async function run() {
  const baseUrl = targetUrl();
  const tests = [
    {
      name: "GET /api/mentor",
      execute: () =>
        requestJson(baseUrl, "/api/mentor", {
          method: "GET",
          cache: "no-store",
        }),
      passes: validHealthResponse,
    },
    {
      name: "POST válido",
      execute: () =>
        requestJson(baseUrl, "/api/mentor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            mentorRequest("¿Qué debería revisar primero?", "cercano"),
          ),
        }),
      passes: validMentorResponse,
    },
    ...TONES.map((tone) => ({
      name: `POST tono ${tone}`,
      execute: () =>
        requestJson(baseUrl, "/api/mentor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            mentorRequest("Necesito un próximo paso concreto.", tone),
          ),
        }),
      passes: validMentorResponse,
    })),
    {
      name: "POST mensaje vacío",
      execute: () =>
        requestJson(baseUrl, "/api/mentor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(mentorRequest("   ", "cercano")),
        }),
      passes: (result) => result.status === 400,
    },
    {
      name: "POST mensaje mayor a 1000",
      execute: () =>
        requestJson(baseUrl, "/api/mentor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(mentorRequest("x".repeat(1001), "cercano")),
        }),
      passes: (result) => result.status === 400,
    },
  ];

  const report = [];
  let failed = false;

  for (const test of tests) {
    try {
      const result = await test.execute();
      const passed = test.passes(result);
      failed ||= !passed;
      report.push({
        prueba: test.name,
        status: result.status,
        source:
          isRecord(result.body) &&
          (result.body.source === "ai" || result.body.source === "fallback")
            ? result.body.source
            : "-",
        durationMs: result.durationMs,
        resultado: passed ? "APROBADA" : "FALLIDA",
      });
    } catch {
      failed = true;
      report.push({
        prueba: test.name,
        status: "RED",
        source: "-",
        durationMs: "-",
        resultado: "FALLIDA",
      });
    }
  }

  console.table(report);
  process.exitCode = failed ? 1 : 0;
}

run().catch(() => {
  console.error("No se pudo ejecutar el smoke test del Mentor.");
  process.exitCode = 1;
});
