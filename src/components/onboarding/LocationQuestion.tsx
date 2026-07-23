import {
  ARGENTINA_COUNTRY,
  argentinaProvinces,
} from "@/data/onboarding";
import { cn } from "@/lib/utils";

interface LocationErrors {
  region?: string;
}

interface LocationQuestionProps {
  region: string;
  city: string;
  errors?: LocationErrors;
  onChange: (field: "region" | "city", value: string) => void;
}

const fieldClassName =
  "h-14 w-full rounded-2xl border bg-surface px-4 text-base text-navy-950 shadow-[0_3px_12px_rgba(6,21,46,0.035)] outline-none transition-[border-color,box-shadow] duration-200 focus:border-teal-600 focus:ring-3 focus:ring-teal-600/15";

export function LocationQuestion({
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
        <input
          id="country"
          name="country"
          type="text"
          value={ARGENTINA_COUNTRY}
          readOnly
          aria-readonly="true"
          className={cn(fieldClassName, "cursor-default bg-background/70")}
        />
      </div>

      <div>
        <label htmlFor="region" className="mb-2 block text-sm font-semibold text-navy-900">
          Región, provincia o departamento
        </label>
        <select
          id="region"
          name="region"
          value={region}
          onChange={(event) => onChange("region", event.target.value)}
          autoComplete="address-level1"
          aria-invalid={Boolean(errors.region)}
          aria-describedby={errors.region ? "region-error" : undefined}
          className={cn(
            fieldClassName,
            "appearance-auto",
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
