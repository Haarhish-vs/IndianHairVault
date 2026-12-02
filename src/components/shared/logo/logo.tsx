"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "hero";
  showWordmark?: boolean;
  className?: string;
}

const sizeMap = {
  sm: "h-10 w-10",
  md: "h-12 w-12",
  lg: "h-16 w-16",
  hero: "h-36 w-36 sm:h-44 sm:w-44 xl:h-52 xl:w-52",
};

const pixelMap = {
  sm: 40,
  md: 48,
  lg: 64,
  hero: 208,
};

export function Logo({
  size = "md",
  showWordmark = false,
  className,
}: LogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full border border-silver/70 bg-white/95",
          sizeMap[size]
        )}
      >
        {!hasError ? (
          <Image
            src="/brand/hair-logo.png"
            alt="Indian Hair Vault Official Logo"
            width={pixelMap[size]}
            height={pixelMap[size]}
            className="h-full w-full object-contain"
            onError={() => setHasError(true)}
            priority={size === "sm" || size === "hero"}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-pearl text-navy">
            <span className="font-serif text-sm font-bold tracking-wider sm:text-base">
              IHV
            </span>
          </div>
        )}
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-tight">
          <span className="font-serif text-sm font-semibold tracking-[0.14em] text-white uppercase sm:text-base">
            Indian
          </span>
          <span className="font-serif text-sm font-semibold tracking-[0.14em] text-white uppercase sm:text-base">
            Hair Vault
          </span>
          <span className="mt-0.5 flex items-center gap-1.5 text-[9px] font-medium tracking-[0.22em] text-silver uppercase">
            <span className="inline-block h-px w-3 bg-silver/60" />
            Raw Hairs
            <span className="inline-block h-px w-3 bg-silver/60" />
          </span>
        </div>
      )}
    </div>
  );
}
