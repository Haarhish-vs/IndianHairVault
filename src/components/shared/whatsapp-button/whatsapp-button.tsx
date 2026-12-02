import { cn } from "@/lib/utils/cn";
import { getWhatsAppUrl } from "@/lib/whatsapp/whatsapp-url";

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: "silver" | "outline";
  className?: string;
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-4 w-4 shrink-0", className)}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.2-.8c.3-.2.7-.1.9.1l1 1.2c.2.3.2.7-.1.9-.6.5-1.5.8-2.4.7-2.6-.3-5.2-2.9-5.5-5.5-.1-.9.2-1.8.7-2.4.2-.3.6-.3.9-.1l1.2 1c.2.2.3.6.1.9l-.8 1.2z" />
    </svg>
  );
}

export function WhatsAppButton({
  label = "Chat on WhatsApp",
  message = "Hello Indian Hair Vault, I would like to inquire about your raw hair collections.",
  variant = "silver",
  className,
}: WhatsAppButtonProps) {
  const href = getWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
        variant === "silver" &&
          "border border-silver bg-pearl text-navy hover:bg-white",
        variant === "outline" &&
          "border border-silver/70 bg-navy/60 text-white hover:border-white hover:bg-deep-blue",
        className
      )}
    >
      <WhatsAppIcon />
      <span>{label}</span>
    </a>
  );
}
