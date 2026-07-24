import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-teal-700 text-white shadow-[0_4px_12px_rgba(0,127,124,0.22)] hover:bg-teal-800 hover:shadow-[0_8px_20px_rgba(0,127,124,0.3)] focus-visible:ring-teal-700 disabled:bg-teal-700",
  secondary:
    "border border-navy-800/20 bg-navy-800/8 text-navy-900 hover:border-navy-800/30 hover:bg-navy-800/12 hover:shadow-[0_8px_24px_rgba(6,21,46,0.08)] focus-visible:ring-navy-800 disabled:bg-navy-800/8",
  outline:
    "border border-border bg-surface text-navy-900 hover:border-teal-600 hover:bg-teal-50 hover:shadow-[0_8px_24px_rgba(6,21,46,0.08)] focus-visible:ring-teal-600",
  ghost:
    "text-navy-900 hover:bg-teal-50 hover:text-teal-700 hover:shadow-[0_8px_24px_rgba(6,21,46,0.08)] focus-visible:ring-teal-600",
  danger:
    "bg-danger-dark text-white shadow-[0_4px_12px_rgba(157,54,54,0.22)] hover:bg-danger-dark hover:shadow-[0_8px_20px_rgba(157,54,54,0.3)] hover:brightness-90 focus-visible:ring-danger-dark disabled:bg-danger-dark",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(
    "group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl font-semibold transition-[color,background-color,border-color,box-shadow,filter,transform] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-auto disabled:cursor-not-allowed disabled:opacity-65 disabled:shadow-none disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:hover:brightness-100 disabled:active:scale-100 motion-reduce:transform-none",
    variants[variant],
    sizes[size],
    className,
  );
}

function ButtonContent({
  leadingIcon,
  trailingIcon,
  children,
}: Pick<ButtonProps, "leadingIcon" | "trailingIcon" | "children">) {
  return (
    <>
      {leadingIcon && <span className="shrink-0">{leadingIcon}</span>}
      {children}
      {trailingIcon && (
        <span className="shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-[3px] group-disabled:translate-x-0 motion-reduce:transform-none">
          {trailingIcon}
        </span>
      )}
    </>
  );
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      <ButtonContent leadingIcon={leadingIcon} trailingIcon={trailingIcon}>
        {children}
      </ButtonContent>
    </button>
  );
}

export interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export function ButtonLink({
  href,
  className,
  variant = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonClasses({ variant, size, className })} {...props}>
      <ButtonContent leadingIcon={leadingIcon} trailingIcon={trailingIcon}>
        {children}
      </ButtonContent>
    </Link>
  );
}
