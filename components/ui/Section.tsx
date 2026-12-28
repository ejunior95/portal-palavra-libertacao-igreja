import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-5 md:px-8 ${className}`}
      {...props}
    />
  );
}

const tones = {
  white: "bg-white",
  silver: "bg-silver-50",
};

export function Section({
  tone = "white",
  children,
  className = "",
  ...props
}: Omit<ComponentProps<"section">, "children"> & {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <section
      className={`py-16 md:py-24 ${tones[tone]} ${className}`}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}
