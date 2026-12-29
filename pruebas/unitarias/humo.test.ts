import { describe, expect, it } from "vitest";

// Prueba de humo: confirma que el corredor de pruebas funciona.
// En el Tema 3 la reemplazas por las pruebas de tu capa de servicios.
describe("entorno de pruebas", () => {
  it("Vitest corre y verifica", () => {
    expect(1 + 1).toBe(2);
  });
});
