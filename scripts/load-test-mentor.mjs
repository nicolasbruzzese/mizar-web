const DEFAULT_TARGET_URL = "http://localhost:3000";
const DEFAULT_TOTAL_REQUESTS = 10;
const DEFAULT_CONCURRENCY = 5;
const REQUEST_TIMEOUT_MS = 20_000;
const TONES = ["cercano", "directo", "mentor", "impulsor"];

function positiveInteger(value, fallback, name) {
  if (value === undefined || value.trim() === "") return fallback;
  if (!/^\d+$/u.test(value.trim())) {
    throw new Error(`${name} debe ser un número entero positivo.`);
  }
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new Error(`${name} debe ser un número entero positivo.`);
  }
  return parsed;
}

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

function percentile(sortedValues, fraction) {
  if (!sortedValues.length) return 0;
  const index = Math.max(
    0,
    Math.min(sortedValues.length - 1, Math.ceil(sortedValues.length * fraction) - 1),
  );
  return sortedValues[index];
}

async function sendRequest(baseUrl, index) {
  const controller = new AbortController();
  const startedAt = performance.now();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const body = {
    message: "¿Cuál puede ser mi próximo paso?",
    history: [],
    context: {
      profile: {
        firstName: `Usuario ${index + 1}`,
        communicationTone: TONES[index % TONES.length],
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

  try {
    const response = await fetch(new URL("/api/mentor", baseUrl), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: controller.signal,
    });
    const durationMs = Math.max(0, Math.round(performance.now() - startedAt));

    if (!response.ok) {
      return { kind: "http-error", durationMs };
    }

    let responseBody;
    try {
      responseBody = await response.json();
    } catch {
      return { kind: "invalid-response", durationMs };
    }

    if (
      !isRecord(responseBody) ||
      (responseBody.source !== "ai" && responseBody.source !== "fallback")
    ) {
      return { kind: "invalid-response", durationMs };
    }

    return {
      kind: "success",
      source: responseBody.source,
      durationMs,
    };
  } catch {
    return {
      kind: "network-error",
      durationMs: Math.max(0, Math.round(performance.now() - startedAt)),
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function run() {
  const baseUrl = targetUrl();
  const totalRequests = positiveInteger(
    process.env.TOTAL_REQUESTS,
    DEFAULT_TOTAL_REQUESTS,
    "TOTAL_REQUESTS",
  );
  const concurrency = positiveInteger(
    process.env.CONCURRENCY,
    DEFAULT_CONCURRENCY,
    "CONCURRENCY",
  );

  if (
    (totalRequests > 50 || concurrency > 20) &&
    process.env.CONFIRM_LOAD_TEST !== "YES"
  ) {
    console.error(
      "Advertencia: esta carga puede consumir créditos. Definí CONFIRM_LOAD_TEST=YES para continuar.",
    );
    process.exitCode = 1;
    return;
  }

  console.warn(
    "Advertencia: si la IA está configurada, esta prueba puede consumir créditos de OpenRouter.",
  );

  const results = new Array(totalRequests);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < totalRequests) {
      const currentIndex = nextIndex;
      nextIndex += 1;
      results[currentIndex] = await sendRequest(baseUrl, currentIndex);
    }
  }

  const workerCount = Math.min(concurrency, totalRequests);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  const successful = results.filter((result) => result.kind === "success");
  const httpErrors = results.filter(
    (result) => result.kind === "http-error",
  ).length;
  const networkErrors = results.filter(
    (result) => result.kind === "network-error",
  ).length;
  const invalidResponses = results.filter(
    (result) => result.kind === "invalid-response",
  ).length;
  const latencies = results
    .map((result) => result.durationMs)
    .sort((left, right) => left - right);
  const average = latencies.length
    ? Math.round(
        latencies.reduce((sum, duration) => sum + duration, 0) /
          latencies.length,
      )
    : 0;

  console.table([
    {
      total: totalRequests,
      exitosas: successful.length,
      erroresHttp: httpErrors,
      erroresRed: networkErrors,
      respuestasInvalidas: invalidResponses,
      sourceAi: successful.filter((result) => result.source === "ai").length,
      sourceFallback: successful.filter(
        (result) => result.source === "fallback",
      ).length,
      latenciaMinMs: latencies[0] ?? 0,
      latenciaPromedioMs: average,
      p50Ms: percentile(latencies, 0.5),
      p95Ms: percentile(latencies, 0.95),
      latenciaMaxMs: latencies.at(-1) ?? 0,
    },
  ]);

  if (httpErrors || networkErrors || invalidResponses) {
    process.exitCode = 1;
  }
}

run().catch(() => {
  console.error(
    "No se pudo ejecutar la prueba de carga. Revisá las variables de entorno.",
  );
  process.exitCode = 1;
});
