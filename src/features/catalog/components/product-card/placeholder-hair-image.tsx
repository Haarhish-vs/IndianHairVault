export function PlaceholderHairImage({ label }: { label?: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-navy via-deep-blue to-navy/95 p-6 text-center">
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="h-20 w-20 opacity-50"
        aria-hidden="true"
      >
        <path
          d="M34 12C44 34 24 56 34 78C42 96 28 106 34 114"
          stroke="#C5CAD2"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M60 10C70 32 50 54 60 76C68 94 54 106 60 114"
          stroke="#F5F6F8"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M86 12C96 34 76 56 86 78C94 96 80 106 86 114"
          stroke="#C5CAD2"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="mt-3 rounded-full border border-silver/35 bg-navy/60 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-silver uppercase">
        {label || "Sample Image Coming Soon"}
      </span>
    </div>
  );
}
