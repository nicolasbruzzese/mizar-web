import { CommunicationToneSelector } from "@/components/communication/CommunicationToneSelector";
import { ChoiceCard } from "@/components/onboarding/ChoiceCard";
import { LocationQuestion } from "@/components/onboarding/LocationQuestion";
import { MultiChoiceCard } from "@/components/onboarding/MultiChoiceCard";
import { TextQuestion } from "@/components/onboarding/TextQuestion";
import {
  RegistrationDataFields,
  type RegistrationDataDraft,
  type RegistrationDataErrors,
} from "@/components/registration/RegistrationDataFields";
import {
  businessSituationOptions,
  challengeOptions,
  formalizationOptions,
  industryOptions,
  managementOptions,
  stageOptions,
  teamSizeOptions,
  type ChoiceOption,
} from "@/data/onboarding";
import { cn } from "@/lib/utils";
import type {
  BusinessChallenge,
  BusinessStage,
  CommunicationTone,
  FormalizationStatus,
  RegistrationDraft,
} from "@/types";

export type RegistrationDraftErrors = Partial<
  Record<keyof RegistrationDraft, string>
>;

interface ChoiceGroupProps {
  id: string;
  legend?: string;
  helper?: string;
  options: readonly ChoiceOption[];
  value: string;
  error?: string;
  onSelect: (value: string) => void;
  compact?: boolean;
}

function ChoiceGroup({
  id,
  legend,
  helper,
  options,
  value,
  error,
  onSelect,
  compact = false,
}: ChoiceGroupProps) {
  const errorId = `${id}-error`;

  return (
    <fieldset
      id={id}
      tabIndex={-1}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? errorId : undefined}
      className="rounded-2xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-teal-600/25"
    >
      {legend ? (
        <legend className="mb-1 text-lg font-semibold text-navy-900">
          {legend}
        </legend>
      ) : (
        <legend className="sr-only">Elegí una opción</legend>
      )}
      {helper ? (
        <p className="mb-3 text-sm leading-6 text-text-secondary">{helper}</p>
      ) : null}
      <div className={cn("grid gap-2.5", compact && "sm:grid-cols-3")}>
        {options.map((option, index) => (
          <ChoiceCard
            key={option.value}
            value={option.value}
            label={option.label}
            description={option.description}
            number={index + 1}
            selected={value === option.value}
            onSelect={onSelect}
          />
        ))}
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="form-error mt-2 text-sm font-medium text-danger-dark"
        >
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

function QuestionHeading({
  children,
  description,
}: {
  children: string;
  description: string;
}) {
  return (
    <div className="mb-6 sm:mb-7">
      <h1
        id="registration-question-title"
        tabIndex={-1}
        className="text-balance font-heading text-[1.75rem] font-semibold leading-[1.18] tracking-tight text-navy-950 outline-none sm:text-4xl"
      >
        {children}
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-7 text-text-secondary sm:text-lg">
        {description}
      </p>
    </div>
  );
}

interface RegistrationStepContentProps {
  currentStep: number;
  draft: RegistrationDraft;
  errors: RegistrationDraftErrors;
  onFieldChange: <K extends keyof RegistrationDraft>(
    field: K,
    value: RegistrationDraft[K],
  ) => void;
  onSingleSelect: <K extends keyof RegistrationDraft>(
    field: K,
    value: RegistrationDraft[K],
    autoAdvance: boolean,
  ) => void;
  onToggleChallenge: (
    challenge: BusinessChallenge,
    selected: boolean,
  ) => void;
}

export function RegistrationStepContent({
  currentStep,
  draft,
  errors,
  onFieldChange,
  onSingleSelect,
  onToggleChallenge,
}: RegistrationStepContentProps) {
  if (currentStep === 1) {
    return (
      <>
        <QuestionHeading description="Así vamos a reconocerlo durante todo tu recorrido.">
          ¿Cómo se llama tu negocio?
        </QuestionHeading>
        <div className="space-y-7">
          <TextQuestion
            id="businessName"
            label="Nombre del negocio"
            value={draft.businessName}
            onChange={(value) => onFieldChange("businessName", value)}
            placeholder="Escribí el nombre de tu negocio"
            autoComplete="organization"
            error={errors.businessName}
          />
          <ChoiceGroup
            id="business-situation-group"
            legend="¿En qué situación está?"
            options={businessSituationOptions}
            value={draft.businessSituation}
            error={errors.businessSituation}
            onSelect={(value) =>
              onSingleSelect("businessSituation", value, false)
            }
          />
        </div>
      </>
    );
  }

  if (currentStep === 2) {
    return (
      <>
        <QuestionHeading description="Elegí la opción que más se acerque. Después vas a poder ajustar los detalles.">
          ¿A qué se dedica tu negocio?
        </QuestionHeading>
        <ChoiceGroup
          id="industry-group"
          options={industryOptions}
          value={draft.industry}
          error={errors.industry}
          onSelect={(value) =>
            onSingleSelect("industry", value, value !== "other")
          }
        />
        {draft.industry === "other" ? (
          <div className="mt-4">
            <TextQuestion
              id="otherIndustry"
              label="Contanos brevemente a qué se dedica"
              value={draft.otherIndustry}
              onChange={(value) => onFieldChange("otherIndustry", value)}
              placeholder="Por ejemplo, turismo rural"
              error={errors.otherIndustry}
              autoFocus
            />
          </div>
        ) : null}
      </>
    );
  }

  if (currentStep === 3) {
    const errorId = "challenge-group-error";
    return (
      <>
        <QuestionHeading description="Elegí una o más opciones. Con esto Mizar arma tu hoja de ruta.">
          ¿Qué es lo que más te cuesta gestionar?
        </QuestionHeading>
        <fieldset
          id="challenge-group"
          tabIndex={-1}
          aria-invalid={Boolean(errors.mainChallenges)}
          aria-describedby={errors.mainChallenges ? errorId : undefined}
          className="rounded-2xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-teal-600/25"
        >
          <legend className="sr-only">
            Elegí una o más dificultades de gestión
          </legend>
          <div className="grid gap-2.5">
            {challengeOptions.map((option, index) => (
              <MultiChoiceCard
                key={option.value}
                value={option.value}
                label={option.label}
                description={option.description}
                number={index + 1}
                selected={draft.mainChallenges.includes(option.value)}
                onChange={(value, selected) =>
                  onToggleChallenge(value as BusinessChallenge, selected)
                }
              />
            ))}
          </div>
          {errors.mainChallenges ? (
            <p
              id={errorId}
              role="alert"
              className="form-error mt-2 text-sm font-medium text-danger-dark"
            >
              {errors.mainChallenges}
            </p>
          ) : null}
          {draft.mainChallenges.length > 1 ? (
            <p className="mt-3 text-sm font-semibold text-teal-700" aria-live="polite">
              {draft.mainChallenges.length} opciones seleccionadas
            </p>
          ) : null}
        </fieldset>
      </>
    );
  }

  if (currentStep === 4) {
    return (
      <>
        <QuestionHeading description="Esto nos ayuda a proponerte pasos realistas para el momento que estás viviendo.">
          ¿En qué momento está tu negocio?
        </QuestionHeading>
        <ChoiceGroup
          id="stage-group"
          options={stageOptions}
          value={draft.stage}
          error={errors.stage}
          onSelect={(value) =>
            onSingleSelect("stage", value as BusinessStage, true)
          }
        />
      </>
    );
  }

  if (currentStep === 5) {
    return (
      <>
        <QuestionHeading description="Contate también a vos si sos parte del trabajo cotidiano.">
          ¿Cuántas personas trabajan en el negocio?
        </QuestionHeading>
        <ChoiceGroup
          id="team-group"
          options={teamSizeOptions}
          value={draft.employeeRange}
          error={errors.employeeRange}
          onSelect={(value) =>
            onSingleSelect("employeeRange", value, true)
          }
        />
      </>
    );
  }

  if (currentStep === 6) {
    return (
      <>
        <QuestionHeading description="Usaremos esta información para contextualizar ejemplos y recomendaciones.">
          ¿Dónde funciona tu negocio?
        </QuestionHeading>
        <LocationQuestion
          region={draft.region}
          city={draft.city}
          errors={{ region: errors.region }}
          onChange={(field, value) => onFieldChange(field, value)}
        />
      </>
    );
  }

  if (currentStep === 7) {
    return (
      <>
        <QuestionHeading description="No hay una respuesta correcta. Elegí la que mejor refleje cómo trabajás hoy.">
          ¿Cómo sentís que llevás la gestión de tu negocio?
        </QuestionHeading>
        <div className="space-y-7">
          <ChoiceGroup
            id="management-group"
            options={managementOptions}
            value={draft.managementConfidence}
            error={errors.managementConfidence}
            onSelect={(value) =>
              onSingleSelect("managementConfidence", value, false)
            }
          />
          <ChoiceGroup
            id="formalization-group"
            legend="¿Tu negocio está formalizado?"
            helper="Podés elegir parcialmente si todavía estás completando trámites."
            options={formalizationOptions}
            value={draft.formalizationStatus}
            error={errors.formalizationStatus}
            compact
            onSelect={(value) =>
              onSingleSelect(
                "formalizationStatus",
                value as FormalizationStatus,
                false,
              )
            }
          />
        </div>
      </>
    );
  }

  if (currentStep === 8) {
    const personalData: RegistrationDataDraft = {
      fullName: draft.fullName,
      email: draft.email,
      acceptedTerms: draft.acceptedTerms,
    };
    const personalErrors: RegistrationDataErrors = {
      fullName: errors.fullName,
      email: errors.email,
      acceptedTerms: errors.acceptedTerms,
    };

    return (
      <>
        <QuestionHeading description="Dejanos tus datos para guardar y personalizar tu experiencia en Mizar.">
          Ahora sí, conozcámonos.
        </QuestionHeading>
        <RegistrationDataFields
          value={personalData}
          errors={personalErrors}
          onChange={(value) => {
            if (value.fullName !== draft.fullName) {
              onFieldChange("fullName", value.fullName);
            }
            if (value.email !== draft.email) {
              onFieldChange("email", value.email);
            }
            if (value.acceptedTerms !== draft.acceptedTerms) {
              onFieldChange("acceptedTerms", value.acceptedTerms);
            }
          }}
        />
      </>
    );
  }

  return (
    <>
      <QuestionHeading description="Elegí el estilo de respuesta que te resulte más útil. Vas a poder cambiarlo después.">
        ¿Cómo querés que Mizar te acompañe?
      </QuestionHeading>
      <CommunicationToneSelector
        value={draft.communicationTone}
        onChange={(tone: CommunicationTone) =>
          onFieldChange("communicationTone", tone)
        }
        showExamples={false}
        compact
      />
      {errors.communicationTone ? (
        <p
          id="communicationTone-error"
          role="alert"
          className="form-error mt-2 text-sm font-medium text-danger-dark"
        >
          {errors.communicationTone}
        </p>
      ) : null}
    </>
  );
}
