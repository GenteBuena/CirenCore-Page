export function isConfigured(value: string) {
  return Boolean(value && !value.includes("[") && !value.includes("]"));
}

export function createWhatsAppUrl(phone: string, message: string) {
  if (!isConfigured(phone)) return "#contacto";
  const cleanPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function createProjectMessage(data: {
  name: string;
  company: string;
  service: string;
  message: string;
}) {
  return [
    "Hola, conocí CirenCore a través de su página web.",
    `Soy ${data.name}${data.company ? ` de ${data.company}` : ""}.`,
    `Me interesa: ${data.service}.`,
    `Necesito conversar sobre: ${data.message}`,
  ].join("\n");
}
