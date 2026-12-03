export interface SampleBookingMessageInput {
  hairGroupLabel: string;
  hairTypeName: string;
  productName: string;
  productUrl?: string;
}

export function buildSampleBookingMessage({
  hairGroupLabel,
  hairTypeName,
  productName,
  productUrl,
}: SampleBookingMessageInput): string {
  const lines = [
    "Hello Indian Hair Vault!",
    "",
    "I am interested in booking this hair sample.",
    "",
    `Hair Group: ${hairGroupLabel}`,
    `Hair Type: ${hairTypeName}`,
    `Product Name: ${productName}`,
  ];

  if (productUrl) {
    lines.push(`Product Link: ${productUrl}`);
  }

  lines.push("", "Please share more details.");

  return lines.join("\n");
}
