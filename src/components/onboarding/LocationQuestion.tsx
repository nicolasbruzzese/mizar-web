import { latinAmericanCountries } from "@/data/onboarding";
import { cn } from "@/lib/utils";

interface LocationErrors {
  country?: string;
  region?: string;
}

interface LocationQuestionProps {
  country: string;
  region: string;
  city: string;
  errors?: LocationErrors;
  onChange: (field: "country" | "region" | "city", value: string) => void;
}

const fieldClassName =
  "h-14 w-full rounded-2xl border bg-surface px-4 text-base text-navy-950 shadow-[0_3px_12px_rgba(6,21,46,0.035)] outline-none transition-[border-color,box-shadow] duration-200 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15";

export function LocationQuestion({
  country,
  region,
  city,
  errors = {},
  onChange,
}: LocationQuestionProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="country" className="mb-2 block text-sm font-semibold text-navy-900">
          País
        </label>
        <select
          id="country"
          name="country"
          value={country}
          onChange={(event) => onChange("country", event.target.value)}
          aria-invalid={Boolean(errors.country)}
          aria-describedby={errors.country ? "country-error" : undefined}
          className={cn(
            fieldClassName,
            "appearance-auto",
            errors.country && "border-danger focus:border-danger focus:ring-danger/15",
          )}
        >
          <option value="">Elegí un país</option>
          {latinAmericanCountries.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.country ? (
          <p id="country-error" role="alert" className="form-error mt-1.5 text-sm font-medium text-danger-dark">
            {errors.country}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="region" className="mb-2 block text-sm font-semibold text-navy-900">
          Región, provincia o departamento
        </label>
        <input
          id="region"
          name="region"
          type="text"
          value={region}
          onChange={(event) => onChange("region", event.target.value)}
          placeholder="Por ejemplo, Córdoba"
          autoComplete="address-level1"
          aria-invalid={Boolean(errors.region)}
          aria-describedby={errors.region ? "region-error" : undefined}
          className={cn(
            fieldClassName,
            "placeholder:text-text-secondary/65",
            errors.region && "border-danger focus:border-danger focus:ring-danger/15",
          )}
        />
        {errors.region ? (
          <p id="region-error" role="alert" className="form-error mt-1.5 text-sm font-medium text-danger-dark">
            {errors.region}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="city" className="mb-2 block text-sm font-semibold text-navy-900">
          Ciudad <span className="font-normal text-text-secondary">(opcional)</span>
        </label>
        <input
          id="city"
          name="city"
          type="text"
          value={city}
          onChange={(event) => onChange("city", event.target.value)}
          placeholder="Por ejemplo, Córdoba capital"
          autoComplete="address-level2"
          className={cn(fieldClassName, "placeholder:text-text-secondary/65")}
        />
      </div>
    </div>
  );
}
