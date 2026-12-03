import { WhatsAppIcon } from "@/components/shared/whatsapp-button/whatsapp-button";
import { buildSampleBookingMessage } from "@/features/product-details/utils/booking-message";
import { getWhatsAppUrl } from "@/lib/whatsapp/whatsapp-url";
import { cn } from "@/lib/utils/cn";

interface WhatsAppBookButtonProps {
  hairGroupLabel: string;
  hairTypeName: string;
  label?: string;
  className?: string;
}

export function WhatsAppBookButton({
  hairGroupLabel,
  hairTypeName,
  label = "Enquire Now",
  className,
}: WhatsAppBookButtonProps) {
  const message = buildSampleBookingMessage({
    hairGroupLabel,
    hairTypeName,
  });

  const href = getWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-deep-blue",
        className
      )}
    >
      <WhatsAppIcon />
      <span>{label}</span>
    </a>
  );
}
