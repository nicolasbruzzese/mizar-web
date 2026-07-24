"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Check, RotateCcw, Save } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MultiChoiceCard } from "@/components/onboarding/MultiChoiceCard";
import { useDemo } from "@/context/DemoContext";
import {
  ARGENTINA_COUNTRY,
  argentinaProvinces,
  challengeOptions,
  employeeCountFromRange,
  formalizationOptions,
  industryOptions,
  stageOptions,
  teamSizeOptions,
} from "@/data/onboarding";
import { cn } from "@/lib/utils";
import type {
  BusinessChallenge,
  BusinessProfile,
  BusinessStage,
  FormalizationStatus,
} from "@/types";

import { ProfileField, profileControlClasses } from "./ProfileField";

interface ProfileDraft {
  businessName: string;
  industry: string;
  otherIndustry: string;
  stage: BusinessStage | "";
  employeeRange: string;
  country: string;
  region: string;
  formalizationStatus: FormalizationStatus | "";
  mainChallenges: BusinessChallenge[];
}

type ProfileErrors = Partial<Record<keyof ProfileDraft, string>>;

function draftFromProfile(profile: BusinessProfile): ProfileDraft {
  return {
    businessName: profile.businessName,
    industry: profile.industry,
    otherIndustry: profile.otherIndustry,
    stage: profile.stage,
    employeeRange: profile.employeeRange,
    country: ARGENTINA_COUNTRY,
    region: profile.region,
    formalizationStatus: profile.formalizationStatus,
    mainChallenges: profile.mainChallenges,
  };
}

function optionLabel(label: string) {
  return label.replace(/\.$/, "");
}

export function BusinessProfileForm({ className }: { className?: string }) {
  const { businessProfile, updateBusinessProfile } = useDemo();
  const [draft, setDraft] = useState<ProfileDraft>(() =>
    draftFromProfile(businessProfile),
  );
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [saved, setSaved] = useState(false);
  const previousProfileDraft = useRef(JSON.stringify(draft));

  const persistedDraft = useMemo(
    () => draftFromProfile(businessProfile),
    [businessProfile],
  );
  const hasChanges = JSON.stringify(draft) !== JSON.stringify(persistedDraft);

  useEffect(() => {
    const previousDraft = previousProfileDraft.current;
    const nextDraft = draftFromProfile(businessProfile);
    previousProfileDraft.current = JSON.stringify(nextDraft);
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;
      setDraft((current) =>
        JSON.stringify(current) === previousDraft ? nextDraft : current,
      );
    });

    return () => {
      cancelled = true;
    };
  }, [businessProfile]);

  function updateField<K extends keyof ProfileDraft>(
    field: K,
    value: ProfileDraft[K],
  ) {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSaved(false);
  }

  function validate() {
    const nextErrors: ProfileErrors = {};

    if (draft.businessName.trim().length < 2) {
      nextErrors.businessName = "Ingresá el nombre del negocio.";
    }
    if (!draft.industry) nextErrors.industry = "Elegí un rubro.";
    if (draft.industry === "other" && draft.otherIndustry.trim().length < 2) {
      nextErrors.otherIndustry = "Contanos brevemente a qué se dedica.";
    }
    if (!draft.stage) nextErrors.stage = "Elegí la etapa del negocio.";
    if (!draft.employeeRange) {
      nextErrors.employeeRange = "Elegí el tamaño del equipo.";
    }
    if (!draft.region) {
      nextErrors.region = "Elegí una provincia.";
    }
    if (!draft.formalizationStatus) {
      nextErrors.formalizationStatus = "Elegí el estado de formalización.";
    }
    if (!draft.mainChallenges.length) {
      nextErrors.mainChallenges = "Elegí al menos una dificultad.";
    }

    setErrors(nextErrors);
    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      window.requestAnimationFrame(() => {
        document.getElementById(firstInvalidField)?.focus();
      });
      return false;
    }

    return true;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    const formalized =
      draft.formalizationStatus === "yes"
        ? true
        : draft.formalizationStatus === "no"
          ? false
          : null;

    updateBusinessProfile({
      businessName: draft.businessName.trim(),
      industry: draft.industry,
      otherIndustry: draft.industry === "other" ? draft.otherIndustry.trim() : "",
      stage: draft.stage as BusinessStage,
      employeeRange: draft.employeeRange,
      employeeCount: employeeCountFromRange(draft.employeeRange),
      country: ARGENTINA_COUNTRY,
      region: draft.region,
      formalizationStatus: draft.formalizationStatus,
      formalized,
      mainChallenges: draft.mainChallenges,
    });
    setSaved(true);
  }

  function handleDiscard() {
    setDraft(draftFromProfile(businessProfile));
    setErrors({});
    setSaved(false);
  }

  const describedBy = (field: keyof ProfileDraft) =>
    errors[field] ? `${field}-error` : undefined;

  return (
    <Card className={cn("min-w-0 overflow-hidden", className)}>
      <section aria-labelledby="business-profile-title">
        <div className="border-b border-border px-5 py-5 sm:px-6 sm:py-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
            Negocio
          </p>
          <h2
            id="business-profile-title"
            className="mt-1.5 font-heading text-xl font-bold text-navy-950 sm:text-2xl"
          >
            Datos para personalizar tu recorrido
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary">
            Estos datos ajustan los ejemplos, las prioridades y el contexto del mentor.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-5 p-5 sm:grid-cols-2 sm:p-6">
            <ProfileField
              id="businessName"
              label="Nombre del negocio"
              error={errors.businessName}
              className="sm:col-span-2"
            >
              <input
                id="businessName"
                name="businessName"
                type="text"
                autoComplete="organization"
                value={draft.businessName}
                onChange={(event) => updateField("businessName", event.target.value)}
                aria-invalid={Boolean(errors.businessName)}
                aria-describedby={describedBy("businessName")}
                className={cn(
                  profileControlClasses,
                  errors.businessName && "border-danger focus:border-danger focus:ring-danger/15",
                )}
              />
            </ProfileField>

            <ProfileField id="industry" label="Rubro" error={errors.industry}>
              <select
                id="industry"
                name="industry"
                value={draft.industry}
                onChange={(event) => updateField("industry", event.target.value)}
                aria-invalid={Boolean(errors.industry)}
                aria-describedby={describedBy("industry")}
                className={cn(
                  profileControlClasses,
                  errors.industry && "border-danger focus:border-danger focus:ring-danger/15",
                )}
              >
                <option value="">Elegí una opción</option>
                {industryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {optionLabel(option.label)}
                  </option>
                ))}
              </select>
            </ProfileField>

            {draft.industry === "other" ? (
              <ProfileField
                id="otherIndustry"
                label="¿A qué se dedica?"
                error={errors.otherIndustry}
              >
                <input
                  id="otherIndustry"
                  name="otherIndustry"
                  type="text"
                  value={draft.otherIndustry}
                  onChange={(event) => updateField("otherIndustry", event.target.value)}
                  aria-invalid={Boolean(errors.otherIndustry)}
                  aria-describedby={describedBy("otherIndustry")}
                  className={cn(
                    profileControlClasses,
                    errors.otherIndustry &&
                      "border-danger focus:border-danger focus:ring-danger/15",
                  )}
                />
              </ProfileField>
            ) : null}

            <ProfileField id="stage" label="Etapa" error={errors.stage}>
              <select
                id="stage"
                name="stage"
                value={draft.stage}
                onChange={(event) =>
                  updateField("stage", event.target.value as BusinessStage | "")
                }
                aria-invalid={Boolean(errors.stage)}
                aria-describedby={describedBy("stage")}
                className={cn(
                  profileControlClasses,
                  errors.stage && "border-danger focus:border-danger focus:ring-danger/15",
                )}
              >
                <option value="">Elegí una opción</option>
                {stageOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {optionLabel(option.label)}
                  </option>
                ))}
              </select>
            </ProfileField>

            <ProfileField
              id="employeeRange"
              label="Personas en el negocio"
              error={errors.employeeRange}
            >
              <select
                id="employeeRange"
                name="employeeRange"
                value={draft.employeeRange}
                onChange={(event) => updateField("employeeRange", event.target.value)}
                aria-invalid={Boolean(errors.employeeRange)}
                aria-describedby={describedBy("employeeRange")}
                className={cn(
                  profileControlClasses,
                  errors.employeeRange &&
                    "border-danger focus:border-danger focus:ring-danger/15",
                )}
              >
                <option value="">Elegí una opción</option>
                {teamSizeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {optionLabel(option.label)}
                  </option>
                ))}
              </select>
            </ProfileField>

            <ProfileField id="country" label="País">
              <input
                id="country"
                name="country"
                type="text"
                value={ARGENTINA_COUNTRY}
                readOnly
                aria-readonly="true"
                className={cn(profileControlClasses, "cursor-default bg-background/70")}
              />
            </ProfileField>

            <ProfileField id="region" label="Provincia, región o departamento" error={errors.region}>
              <select
                id="region"
                name="region"
                autoComplete="address-level1"
                value={draft.region}
                onChange={(event) => updateField("region", event.target.value)}
                aria-invalid={Boolean(errors.region)}
                aria-describedby={describedBy("region")}
                className={cn(
                  profileControlClasses,
                  errors.region && "border-danger focus:border-danger focus:ring-danger/15",
                )}
              >
                <option value="">Elegí una provincia</option>
                {argentinaProvinces.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
            </ProfileField>

            <ProfileField
              id="formalizationStatus"
              label="Formalización"
              error={errors.formalizationStatus}
            >
              <select
                id="formalizationStatus"
                name="formalizationStatus"
                value={draft.formalizationStatus}
                onChange={(event) =>
                  updateField(
                    "formalizationStatus",
                    event.target.value as FormalizationStatus | "",
                  )
                }
                aria-invalid={Boolean(errors.formalizationStatus)}
                aria-describedby={describedBy("formalizationStatus")}
                className={cn(
                  profileControlClasses,
                  errors.formalizationStatus &&
                    "border-danger focus:border-danger focus:ring-danger/15",
                )}
              >
                <option value="">Elegí una opción</option>
                {formalizationOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {optionLabel(option.label)}
                  </option>
                ))}
              </select>
            </ProfileField>

            <fieldset
              id="mainChallenges"
              tabIndex={-1}
              aria-invalid={Boolean(errors.mainChallenges)}
              aria-describedby={
                errors.mainChallenges ? "mainChallenges-error" : undefined
              }
              className="rounded-2xl sm:col-span-2 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-teal-600/25 focus-visible:ring-offset-2"
            >
              <legend className="mb-2 text-sm font-semibold text-navy-900">
                Principales dificultades
              </legend>
              <div className="grid gap-2.5 md:grid-cols-2">
                {challengeOptions.map((option) => (
                  <MultiChoiceCard
                    key={option.value}
                    value={option.value}
                    label={option.label}
                    description={option.description}
                    selected={draft.mainChallenges.includes(option.value)}
                    onChange={(value, selected) => {
                      const challenge = value as BusinessChallenge;
                      updateField(
                        "mainChallenges",
                        selected
                          ? [...new Set([...draft.mainChallenges, challenge])]
                          : draft.mainChallenges.filter(
                              (item) => item !== challenge,
                            ),
                      );
                    }}
                  />
                ))}
              </div>
              {errors.mainChallenges ? (
                <p
                  id="mainChallenges-error"
                  role="alert"
                  className="form-error mt-1.5 text-sm font-medium text-danger-dark"
                >
                  {errors.mainChallenges}
                </p>
              ) : null}
            </fieldset>
          </div>

          <div className="border-t border-border bg-background/55 px-5 py-4 sm:px-6">
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div aria-live="polite" className="min-h-6 text-sm">
                {saved ? (
                  <span className="inline-flex items-center gap-2 font-semibold text-teal-700">
                    <Check aria-hidden="true" size={17} />
                    Cambios guardados en esta demo.
                  </span>
                ) : hasChanges ? (
                  <span className="text-text-secondary">Tenés cambios sin guardar.</span>
                ) : (
                  <span className="text-text-secondary">Los datos están al día.</span>
                )}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  variant="ghost"
                  leadingIcon={<RotateCcw aria-hidden="true" size={17} />}
                  onClick={handleDiscard}
                  disabled={!hasChanges}
                  className="w-full sm:w-auto"
                >
                  Descartar
                </Button>
                <Button
                  type="submit"
                  leadingIcon={<Save aria-hidden="true" size={17} />}
                  disabled={!hasChanges}
                  className="w-full sm:w-auto"
                >
                  Guardar cambios
                </Button>
              </div>
            </div>
          </div>
        </form>
      </section>
    </Card>
  );
}
