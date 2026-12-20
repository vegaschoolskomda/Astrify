import { normalizeWhatsappNumber } from "./format";

export interface WhatsAppFieldEntry {
  label: string;
  value: string;
}

export function buildWhatsAppMessageFromEntries(params: {
  serviceName: string;
  template?: string | null;
  entries: WhatsAppFieldEntry[];
  orderCode?: string;
}): string {
  const cleanEntries = params.entries.filter((entry) => entry.value.trim().length > 0);
  const formattedList = cleanEntries
    .map((entry) => `${entry.label}: ${entry.value.trim()}`)
    .join("\n");

  if (params.template && params.template.trim().length > 0) {
    let message = params.template
      .replaceAll("{{service_name}}", params.serviceName)
      .replaceAll("{{order_code}}", params.orderCode ?? "-")
      .replaceAll("{{fields}}", formattedList);

    for (const entry of cleanEntries) {
      message = message.replaceAll(`{{${entry.label}}}`, entry.value.trim());
    }

    if (!params.template.includes("{{fields}}") && cleanEntries.length > 0) {
      message = `${message}\n\n${formattedList}`;
    }

    return message.trim();
  }

  const lines = [
    `Halo Astrify, saya ingin berkonsultasi mengenai ${params.serviceName}.`,
    "",
    params.orderCode ? `Kode Referensi: ${params.orderCode}` : "",
    formattedList,
    "",
    "Mohon informasi lebih lanjut mengenai layanan ini.",
  ].filter((line, index, arr) => {
    if (line !== "") return true;
    return index > 0 && arr[index - 1] !== "";
  });

  return lines.join("\n").trim();
}

export function buildWhatsAppClickToChatUrl(
  destinationNumber: string,
  message: string
): string {
  const normalized = normalizeWhatsappNumber(destinationNumber);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${normalized}?text=${encoded}`;
}
