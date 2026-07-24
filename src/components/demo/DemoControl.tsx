"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  Map,
  MessageCircle,
  Play,
  Presentation,
  RotateCcw,
  Sun,
} from "lucide-react";

import { DemoStatus } from "@/components/demo/DemoStatus";
import { MentorDiagnosticsCard } from "@/components/demo/MentorDiagnosticsCard";
import { ResetConfirmation } from "@/components/demo/ResetConfirmation";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useDemo } from "@/context/DemoContext";
import { getDisplayName } from "@/lib/identity";
import { apiMentorService } from "@/services/mentor/ApiMentorService";

interface DemoDestination {
  label: string;
  description: string;
  href: string;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

const directDestinations: DemoDestination[] = [
  {
    label: "Entrar directamente a Para hoy",
    description: "Abrí el tablero con el perfil precargado de demostración.",
    href: "/hoy",
    icon: Sun,
  },
  {
    label: "Abrir Hoja de ruta",
    description: "Revisá el módulo, las lecciones y el progreso actual.",
    href: "/plan",
    icon: Map,
  },
  {
    label: "Abrir Diagnóstico",
    description: "Iniciá la orientación educativa de Finanzas.",
    href: "/diagnostico/finanzas",
    icon: ClipboardCheck,
  },
  {
    label: "Abrir Lección",
    description: "Entrá a Cómo leer tu flujo de caja.",
    href: "/leccion/flujo-de-caja",
    icon: BookOpen,
  },
  {
    label: "Abrir Mentor",
    description: "Probá el chat contextual con IA y fallback automático.",
    href: "/mentor",
    icon: MessageCircle,
  },
];

export function DemoControl() {
  const router = useRouter();
  const {
    registration,
    onboardingCompleted,
    diagnosticCompleted,
    assignedLevel,
    completedLessonIds,
    completedDailyCardIds,
    mentorMessages,
    mentorDiagnostics,
    profileSource,
    updateMentorDiagnostics,
    resetDemo,
  } = useDemo();
  const [resetConfirmationOpen, setResetConfirmationOpen] = useState(false);
  const [resetConfirmed, setResetConfirmed] = useState(false);
  const acceptHealthResultRef = useRef(true);

  useEffect(() => {
    acceptHealthResultRef.current = true;

    void apiMentorService
      .getHealth()
      .then((health) => {
        if (!acceptHealthResultRef.current) return;
        updateMentorDiagnostics({
          enabled: health.enabled,
          configured: health.configured,
          model: health.model,
        });
      })
      .catch(() => {
        // El control sigue disponible aunque el health check no responda.
      });

    return () => {
      acceptHealthResultRef.current = false;
    };
  }, [updateMentorDiagnostics]);

  function startFullJourney() {
    acceptHealthResultRef.current = false;
    resetDemo();
    router.push("/registro");
  }

  function handleReset() {
    acceptHealthResultRef.current = false;
    resetDemo();
    setResetConfirmationOpen(false);
    setResetConfirmed(true);
    window.requestAnimationFrame(() => {
      document.getElementById("demo-reset-status")?.focus();
    });
  }

  return (
    <main className="min-h-svh bg-background">
      <header className="border-b border-white/10 bg-navy-950">
        <div className="container-system flex min-h-18 items-center justify-between gap-4 px-5 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Mizar, volver a la landing"
            className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-4 focus-visible:ring-offset-navy-950"
          >
            <Image
              src="/brand/mizar-logo-white.png.png"
              alt="Mizar"
              width={1583}
              height={489}
              priority
              className="h-auto w-[118px] sm:w-[132px]"
            />
          </Link>
          <ButtonLink
            href="/"
            variant="ghost"
            size="sm"
            leadingIcon={<ArrowLeft aria-hidden="true" size={16} />}
            className="text-white/75 hover:bg-white/10 hover:text-white focus-visible:ring-teal-500 focus-visible:ring-offset-navy-950"
          >
            Volver a la landing
          </ButtonLink>
        </div>
      </header>

      <div className="container-system px-5 py-7 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="max-w-3xl">
          <Badge variant="neutral" className="gap-1.5">
            <Presentation aria-hidden="true" size={14} />
            Control de presentación
          </Badge>
          <h1 className="mt-4 text-balance font-heading text-3xl font-bold tracking-[-0.035em] text-navy-950 sm:text-4xl">
            Demo navegable de Mizar
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
            Iniciá el recorrido completo o saltá a una pantalla puntual sin depender de pasos anteriores.
          </p>
          <p className="mt-3 text-sm font-medium text-teal-700">
            Este control existe solo en esta ruta y no forma parte de la experiencia pública.
          </p>
        </div>

        <div className="mt-7 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <div className="min-w-0 space-y-6">
            <Card className="min-w-0 border-teal-600/25 bg-teal-50 p-5 sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                    Recorrido principal
                  </p>
                  <h2 className="mt-1.5 font-heading text-xl font-bold text-navy-950">
                    Empezá desde cero
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-text-secondary">
                    Restablece el estado de la sesión y abre Registro para recorrer todo el prototipo.
                  </p>
                </div>
                <Button
                  id="demo-reset-trigger"
                  type="button"
                  size="lg"
                  onClick={startFullJourney}
                  leadingIcon={<Play aria-hidden="true" size={18} />}
                  className="w-full sm:w-auto"
                >
                  Comenzar recorrido completo
                </Button>
              </div>
            </Card>

            <section aria-labelledby="demo-direct-title">
              <div className="mb-3">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                  Accesos directos
                </p>
                <h2 id="demo-direct-title" className="mt-1 font-heading text-xl font-bold text-navy-950">
                  Elegí qué querés mostrar
                </h2>
              </div>

              <div className="grid min-w-0 gap-3 sm:grid-cols-2">
                {directDestinations.map((destination) => {
                  const Icon = destination.icon;
                  return (
                    <Card key={destination.href} className="min-w-0 p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-2">
                        <span
                          aria-hidden="true"
                          className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/15"
                        >
                          <Icon className="size-5" />
                        </span>
                        <span
                          aria-hidden="true"
                          className="mt-1 shrink-0 rounded-md bg-background px-2 py-1 font-mono text-[11px] leading-none text-text-secondary ring-1 ring-inset ring-border"
                        >
                          {destination.href}
                        </span>
                      </div>
                      <h3 className="mt-3 font-heading text-base font-bold leading-6 text-navy-950">
                        {destination.label}
                      </h3>
                      <p className="mt-1 min-h-10 text-sm leading-5 text-text-secondary">
                        {destination.description}
                      </p>
                      <ButtonLink
                        href={destination.href}
                        variant="outline"
                        size="sm"
                        className="mt-4 w-full whitespace-normal text-center"
                        aria-label={destination.label}
                      >
                        {destination.label}
                      </ButtonLink>
                    </Card>
                  );
                })}
              </div>
            </section>

            <Card className="min-w-0 border-danger/25 p-5 shadow-none sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-navy-950">
                    <AlertTriangle aria-hidden="true" size={18} className="shrink-0 text-danger-dark" />
                    Restablecer la sesión
                  </h2>
                  <p className="mt-1.5 text-sm leading-6 text-text-secondary">
                    Borra respuestas y progreso de la sesión, y recupera el
                    perfil inicial de demostración.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="danger"
                  onClick={() => {
                    setResetConfirmed(false);
                    setResetConfirmationOpen(true);
                  }}
                  leadingIcon={<RotateCcw aria-hidden="true" size={17} />}
                  className="w-full sm:w-auto"
                  hidden={resetConfirmationOpen}
                >
                  Reiniciar demo
                </Button>
              </div>
              {resetConfirmationOpen ? (
                <ResetConfirmation
                  message="Se borrarán las respuestas y el progreso de esta sesión."
                  onCancel={() => setResetConfirmationOpen(false)}
                  onConfirm={handleReset}
                  returnFocusId="demo-reset-trigger"
                />
              ) : null}
              <div className="min-h-6" aria-live="polite">
                {resetConfirmed ? (
                  <p
                    id="demo-reset-status"
                    tabIndex={-1}
                    className="mt-3 text-sm font-semibold text-teal-700 outline-none"
                  >
                    Demo reiniciada. Los datos iniciales ya están disponibles.
                  </p>
                ) : null}
              </div>
            </Card>
          </div>

          <aside className="min-w-0 space-y-6 lg:sticky lg:top-8">
            <DemoStatus
              registrationName={
                getDisplayName(registration?.fullName, profileSource) ||
                "Perfil sin nombre"
              }
              registrationCompleted={Boolean(registration)}
              onboardingCompleted={onboardingCompleted}
              diagnosticCompleted={diagnosticCompleted}
              assignedLevel={assignedLevel ?? 2}
              lessonCompleted={completedLessonIds.includes("flujo-de-caja")}
              completedDailyCards={completedDailyCardIds.length}
              mentorMessageCount={mentorMessages.length}
            />
            <MentorDiagnosticsCard diagnostics={mentorDiagnostics} />
          </aside>
        </div>
      </div>
    </main>
  );
}
