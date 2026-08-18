import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";

type Variant = "primary" | "outline" | "outlineLight" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-soft hover:bg-brand-700 active:bg-brand-800",
  outline:
    "border-2 border-brand-600 text-brand-700 bg-transparent hover:bg-brand-50 active:bg-brand-100",
  outlineLight:
    "border-2 border-white/70 text-white bg-transparent hover:bg-white/10 active:bg-white/20",
  ghost: "text-slate-700 hover:bg-slate-100",
  light:
    "bg-white text-brand-800 shadow-soft hover:bg-brand-50 active:bg-brand-100",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

type BaseProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "href">;

type ButtonAsLink = BaseProps & { href: string } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "href"
  >;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function contentOf(children: ReactNode, withArrow: boolean) {
  return (
    <>
      {children}
      {withArrow && (
        <ArrowRightIcon
          width={18}
          height={18}
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
}

function classesOf(variant: Variant, size: Size, className: string) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold",
    "transition-colors duration-200 cursor-pointer select-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ].join(" ");
}

export function Button(props: ButtonProps) {
  if ("href" in props) {
    const {
      href,
      variant = "primary",
      size = "md",
      withArrow = false,
      className = "",
      children,
      ...rest
    } = props as ButtonAsLink;

    return (
      <Link href={href} className={`group ${classesOf(variant, size, className)}`} {...rest}>
        {contentOf(children, withArrow)}
      </Link>
    );
  }

  const {
    variant = "primary",
    size = "md",
    withArrow = false,
    className = "",
    children,
    type = "button",
    ...rest
  } = props as ButtonAsButton;

  return (
    <button type={type} className={`group ${classesOf(variant, size, className)}`} {...rest}>
      {contentOf(children, withArrow)}
    </button>
  );
}