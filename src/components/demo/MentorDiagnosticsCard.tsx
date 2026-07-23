import { Bot, Clock3, Cpu, ListChecks, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type {
  MentorDiagnostics,
  MentorFallbackReason,
} from "@/types/mentor";

const FALLBACK_REASON_LABELS: Record<MentorFallbackReason, string> = {
  disabled: "IA deshabilitada",
  not_configured: "IA sin configurar",
  timeout: "Tiempo de espera agotado",
  authentication: "Autenticación del proveedor",
  credits: "Créditos del proveedor",
  rate_limit: "Límite de solicitudes",
  provider: "Respuesta del proveedor",
  invalid_response: "Respuesta inválida",
  network: "Conexión con la API",
  unknown: "Contingencia no identificada",
};

function configurationLabel(diagnostics: MentorDiagnostics) {
  if (diagnostics.enabled === null || diagnostics.configured === null) {
    return "Estado no consultado";
  }
  if (!diagnostics.enabled) return "IA deshabilitada";
  return diagnostics.configured ? "IA configurada" : "IA sin configurar";
}

export function MentorDiagnosticsCard({
  diagnostics,
}: {
  diagnostics: MentorDiagnostics;
}) {
  return (
    <Card className="min-w-0 p-5 sm:p-6" aria-labelledby="mentor-diagnostics-title">
      <Badge variant="neutral">Sólo modo demo</Badge>
      <h2
        id="mentor-diagnostics-title"
        className="mt-3 font-heading text-lg font-bold text-navy-950"
      >
        Diagnóstico del Mentor
      </h2>

      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 size-4 shrink-0 text-teal-700"
            aria-hidden="true"
          />
          <div>
            <dt className="font-semibold text-navy-950">Configuración</dt>
            <dd className="mt-0.5 text-text-secondary">
              {configurationLabel(diagnostics)}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Cpu
            className="mt-0.5 size-4 shrink-0 text-teal-700"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <dt className="font-semibold text-navy-950">Modelo</dt>
            <dd className="mt-0.5 break-words text-text-secondary">
              {diagnostics.model ?? "No informado"}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Bot
            className="mt-0.5 size-4 shrink-0 text-teal-700"
            aria-hidden="true"
          />
          <div>
            <dt className="font-semibold text-navy-950">Última fuente</dt>
            <dd className="mt-0.5 text-text-secondary">
              {diagnostics.lastSource === "ai"
                ? "IA"
                : diagnostics.lastSource === "fallback"
                  ? "Fallback"
                  : "Sin consultas"}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock3
            className="mt-0.5 size-4 shrink-0 text-teal-700"
            aria-hidden="true"
          />
          <div>
            <dt className="font-semibold text-navy-950">Duración</dt>
            <dd className="mt-0.5 text-text-secondary">
              {diagnostics.durationMs === undefined
                ? "Sin datos"
                : `${Math.round(diagnostics.durationMs)} ms`}
            </dd>
          </div>
        </div>
      </dl>

      {diagnostics.communicationTone || diagnostics.managementLevel ? (
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {diagnostics.communicationTone ? (
            <Badge variant="teal">
              Tono: {diagnostics.communicationTone}
            </Badge>
          ) : null}
          {diagnostics.managementLevel ? (
            <Badge variant="neutral">
              Nivel: {diagnostics.managementLevel}
            </Badge>
          ) : null}
        </div>
      ) : null}

      {diagnostics.selectedFragmentIds?.length ? (
        <div className="mt-4 flex items-start gap-3 rounded-xl bg-background px-3 py-3 text-xs">
          <ListChecks
            className="mt-0.5 size-4 shrink-0 text-teal-700"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-semibold text-navy-950">Contenido seleccionado</p>
            {diagnostics.selectedTopics?.length ? (
              <p className="mt-1 break-words leading-5 text-text-secondary">
                Temas: {diagnostics.selectedTopics.join(" · ")}
              </p>
            ) : null}
            <p className="mt-1 break-words leading-5 text-text-secondary">
              Fragmentos: {diagnostics.selectedFragmentIds.join(" · ")}
            </p>
          </div>
        </div>
      ) : null}

      {diagnostics.fallbackReason ? (
        <p className="mt-4 rounded-xl border border-warning/25 bg-warning/10 px-3 py-2 text-xs leading-5 text-navy-900">
          Motivo del fallback:{" "}
          {FALLBACK_REASON_LABELS[diagnostics.fallbackReason]}.
        </p>
      ) : null}
    </Card>
  );
}
