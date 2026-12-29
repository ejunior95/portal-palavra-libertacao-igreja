import { useId } from "react";

type FieldProps = {
  name: string;
  label: string;
  multiline?: boolean;
  placeholder?: string;
  autoComplete?: string;
  maxLength?: number;
  required?: boolean;
  error?: string | null;
};

/** Campo de formulário com rótulo e erro ligados para leitores de tela. */
export function Field({ label, multiline, error, ...props }: FieldProps) {
  const id = useId();
  const control = {
    ...props,
    id,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    className: `w-full rounded-control border bg-white px-4 py-3 text-base placeholder:text-silver-600 focus-visible:outline-offset-0 ${
      error ? "border-live" : "border-silver-500"
    }`,
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={5}
          {...control}
          className={`grow ${control.className}`}
        />
      ) : (
        <input type="text" {...control} />
      )}
      {error && (
        <p
          id={`${id}-error`}
          className="text-base font-semibold text-live-dark"
        >
          {error}
        </p>
      )}
    </div>
  );
}
