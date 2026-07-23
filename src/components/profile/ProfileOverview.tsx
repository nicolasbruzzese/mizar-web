"use client";

import { ArrowRight, BookOpenCheck, Mail, UserRound } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useDemo } from "@/context/DemoContext";
import { getDisplayName } from "@/lib/identity";
import { cn } from "@/lib/utils";

export function ProfileUserCard({ className }: { className?: string }) {
  const { registration, profileSource } = useDemo();
  const name =
    getDisplayName(registration?.fullName, profileSource) || "Tu perfil";
  const email = registration?.email || "Sin correo registrado";

  return (
    <Card className={cn("min-w-0 p-5 sm:p-6", className)}>
      <section aria-labelledby="profile-user-title">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
              Usuario
            </p>
            <h2
              id="profile-user-title"
              className="mt-1.5 font-heading text-xl font-bold text-navy-950"
            >
              Tus datos
            </h2>
          </div>
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/20">
            <UserRound aria-hidden="true" size={21} />
          </span>
        </div>

        <dl className="mt-5 space-y-4">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.12em] text-text-secondary">
              Nombre
            </dt>
            <dd className="mt-1 font-semibold text-navy-950">{name}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-text-secondary">
              <Mail aria-hidden="true" size={14} />
              Correo
            </dt>
            <dd className="mt-1 break-all text-sm font-medium text-navy-900">{email}</dd>
          </div>
        </dl>

        {profileSource === "demo" ? (
          <Badge variant="neutral" className="mt-5">
            Perfil precargado para la demo
          </Badge>
        ) : null}
      </section>
    </Card>
  );
}

export function ProfileProgressCard({ className }: { className?: string }) {
  const {
    assignedLevel,
    completedDailyCardIds,
    completedLessonIds,
    diagnosticCompleted,
  } = useDemo();
  const lessonCompleted = completedLessonIds.includes("flujo-de-caja");
  const completedLessons = Math.min(7, 2 + completedLessonIds.length);
  const lessonProgress = Math.round((completedLessons / 7) * 100);
  const level = assignedLevel ?? 2;
  const nextStep = !diagnosticCompleted
    ? {
        label: "Hacer el diagnóstico de Finanzas",
        href: "/diagnostico/finanzas",
      }
    : lessonCompleted
      ? { label: "Empezar Proyectar tu próximo mes", href: "/plan" }
      : {
          label: "Completar Cómo leer tu flujo de caja",
          href: "/leccion/flujo-de-caja",
        };

  return (
    <Card className={cn("min-w-0 p-5 sm:p-6", className)}>
      <section aria-labelledby="profile-progress-title">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
              Progreso
            </p>
            <h2
              id="profile-progress-title"
              className="mt-1.5 font-heading text-xl font-bold text-navy-950"
            >
              Finanzas y flujo de caja
            </h2>
          </div>
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-600/20">
            <BookOpenCheck aria-hidden="true" size={21} />
          </span>
        </div>

        <div className="mt-5 rounded-2xl bg-teal-50 p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-navy-900">Nivel de Finanzas</span>
            <Badge variant="teal">Nivel {level}</Badge>
          </div>
          <ProgressBar
            value={lessonProgress}
            label={`${completedLessons} de 7 lecciones completadas`}
            showValue
            ariaLabel={`Progreso en Finanzas: ${completedLessons} de 7 lecciones completadas`}
          />
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-background p-3.5">
            <dt className="text-xs font-semibold leading-5 text-text-secondary">
              Lecciones
            </dt>
            <dd className="mt-1 font-heading text-xl font-bold text-navy-950">
              {completedLessons}
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-background p-3.5">
            <dt className="text-xs font-semibold leading-5 text-text-secondary">
              Tarjetas diarias
            </dt>
            <dd className="mt-1 font-heading text-xl font-bold text-navy-950">
              {completedDailyCardIds.length}
            </dd>
          </div>
        </dl>

        <div className="mt-5 border-t border-border pt-5">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-text-secondary">
            Próximo paso
          </p>
          <p className="mt-1.5 text-sm font-semibold leading-6 text-navy-950">
            {nextStep.label}
          </p>
          <ButtonLink
            href={nextStep.href}
            variant="outline"
            size="sm"
            trailingIcon={<ArrowRight aria-hidden="true" size={16} />}
            className="mt-4 w-full"
          >
            Ir al próximo paso
          </ButtonLink>
        </div>
      </section>
    </Card>
  );
}
