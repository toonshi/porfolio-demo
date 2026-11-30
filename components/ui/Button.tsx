import clsx from "clsx";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "solid" | "quiet";

const base =
  "group/button inline-flex min-h-11 items-center justify-center gap-2 rounded-thumb px-5 text-[0.9375rem] leading-none " +
  "transition-[background-color,color,scale] duration-(--dur-fast) ease-swift select-none " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  // The one solid accent per section: ivory fill, charcoal text.
  solid: "bg-ink text-paper hover:bg-[#fff8ea]",
  // Quiet: chip surface, ivory text.
  quiet: "bg-chip text-ink hover:bg-chip-hover",
};

type Common = {
  variant?: Variant;
  /** Disable the press scale where motion would distract. */
  static?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type AsButton = Common & Omit<ComponentPropsWithoutRef<"button">, keyof Common> & { href?: undefined };
type AsLink = Common & Omit<ComponentPropsWithoutRef<"a">, keyof Common> & { href: string };

export function buttonClass(variant: Variant = "quiet", isStatic = false, extra = "") {
  return clsx(base, variants[variant], !isStatic && "active:scale-[0.96]", extra);
}

export function Button(props: AsButton | AsLink) {
  const { variant = "quiet", static: isStatic, leadingIcon, trailingIcon, className = "", children, ...rest } = props;
  const cls = buttonClass(variant, isStatic, className);
  const inner = (
    <>
      {leadingIcon ? <span aria-hidden className="-ml-0.5 flex size-[18px] items-center">{leadingIcon}</span> : null}
      <span>{children}</span>
      {trailingIcon ? <span aria-hidden className="-mr-0.5 flex size-[18px] items-center">{trailingIcon}</span> : null}
    </>
  );
  if (typeof rest.href === "string") {
    const external = /^https?:\/\//.test(rest.href);
    return (
      <a
        {...(rest as ComponentPropsWithoutRef<"a">)}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" {...(rest as ComponentPropsWithoutRef<"button">)} className={cls}>
      {inner}
    </button>
  );
}
