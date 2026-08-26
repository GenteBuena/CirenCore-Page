import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("CirenCore landing page", () => {
  it("opens and closes the mobile navigation", async () => {
    const user = userEvent.setup();
    render(<App />);

    const menuButton = screen.getByRole("button", { name: "Abrir menú" });
    await user.click(menuButton);

    expect(screen.getByRole("button", { name: "Cerrar menú" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("expands a frequently asked question", async () => {
    const user = userEvent.setup();
    render(<App />);

    const question = screen.getByRole("button", {
      name: /02 ¿Qué incluye el diagnóstico inicial\?/i,
    });
    await user.click(question);

    expect(question).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(/presencia digital, adquisición, conversión/i),
    ).toBeVisible();
  });

  it("validates and prepares the contact fallback", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText("Nombre *"), "Ana López");
    await user.type(screen.getByLabelText("Empresa"), "Nova");
    await user.type(screen.getByLabelText("Correo *"), "ana@nova.com");
    await user.type(screen.getByLabelText("Teléfono o WhatsApp *"), "60000000");
    await user.selectOptions(
      screen.getByLabelText("Servicio de interés *"),
      "CirenCore Automate — CRM, automatización e IA",
    );
    await user.type(
      screen.getByLabelText("¿Qué necesitas resolver? *"),
      "Necesitamos reducir tareas manuales del equipo comercial.",
    );
    await user.click(
      screen.getByLabelText(/Acepto el tratamiento de mis datos/i),
    );
    await user.click(screen.getByRole("button", { name: /Enviar solicitud/i }));

    expect(
      await screen.findByText(/completa el envío en la ventana de WhatsApp/i),
    ).toBeVisible();
  });
});
