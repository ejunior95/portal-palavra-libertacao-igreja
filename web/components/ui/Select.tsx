import { useId, type ComponentProps } from "react";

/** Lista de escolha com rótulo. Abre a do próprio aparelho. */
export function Select({
  label,
  className = "",
  ...props
}: ComponentProps<"select"> & { label: string }) {
  const id = useId();
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <select
        id={id}
        {...props}
        className="min-h-12 w-full rounded-control border border-silver-500 bg-white px-3 text-base focus-visible:outline-offset-0"
      />
    </div>
  );
}
