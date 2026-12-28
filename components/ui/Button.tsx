import Link from "next/link";
import { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-white hover:bg-gold-dark border border-gold hover:border-gold-dark",
  secondary:
    "bg-white text-gold-dark border border-gold hover:bg-gold-light/30",
  outline:
    "bg-transparent text-gold-dark border border-gold hover:bg-gold-light/20",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <Link
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors ${variantClasses[variant]} ${className}`}
      {...props}
    />
  );
}
