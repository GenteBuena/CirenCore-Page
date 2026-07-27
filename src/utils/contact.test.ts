import { describe, expect, it } from "vitest";
import { createProjectMessage, createWhatsAppUrl } from "./contact";

describe("contact utilities", () => {
  it("creates an encoded WhatsApp URL", () => {
    const result = createWhatsAppUrl("+507 6000-0000", "Hola CirenCore");
    expect(result).toBe("https://wa.me/50760000000?text=Hola%20CirenCore");
  });

  it("uses the contact section while the number is a placeholder", () => {
    expect(createWhatsAppUrl("[WHATSAPP_NUMBER]", "Hola")).toBe("#contacto");
  });

  it("creates a contextual project message", () => {
    const result = createProjectMessage({
      name: "Ana",
      company: "Nova",
      service: "Automatización",
      message: "Reducir tareas manuales del equipo comercial.",
    });
    expect(result).toContain("Ana de Nova");
    expect(result).toContain("Automatización");
  });
});
