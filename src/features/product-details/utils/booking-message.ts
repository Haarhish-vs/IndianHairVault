export interface SampleBookingMessageInput {
  hairGroupLabel: string;
  hairTypeName: string;
}

export function buildSampleBookingMessage({
  hairGroupLabel,
  hairTypeName,
}: SampleBookingMessageInput): string {
  return [`Hair Group: ${hairGroupLabel}`, `Hair Type: ${hairTypeName}`].join(
    "\n"
  );
}
