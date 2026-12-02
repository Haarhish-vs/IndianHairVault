import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        isCentered ? "mx-auto max-w-2xl text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-2 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-deep-blue uppercase",
            isCentered && "justify-center"
          )}
        >
          {isCentered && <span className="h-px w-8 bg-silver" aria-hidden="true" />}
          <span>{eyebrow}</span>
          <span className="h-px w-8 bg-silver" aria-hidden="true" />
        </div>
      )}
      <h2 className="font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm leading-relaxed text-ink/75 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
