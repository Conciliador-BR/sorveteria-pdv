import { describe, expect, it } from "vitest";
import { formatarQuantidadeFreezer, sugerirNomeFreezer } from "./regras";

describe("formatarQuantidadeFreezer", () => {
  it("usa singular só para 1", () => {
    expect(formatarQuantidadeFreezer(1, "caixa")).toBe("1 caixa");
    expect(formatarQuantidadeFreezer(3, "caixa")).toBe("3 caixas");
    expect(formatarQuantidadeFreezer(0, "pote")).toBe("0 potes");
    expect(formatarQuantidadeFreezer(12, "picole")).toBe("12 picolés");
  });
});

describe("sugerirNomeFreezer", () => {
  it("sugere o menor número livre", () => {
    expect(sugerirNomeFreezer([])).toBe("Freezer 1");
    expect(sugerirNomeFreezer(["Freezer 1", "Loja (embaixo)"])).toBe("Freezer 2");
    expect(sugerirNomeFreezer(["freezer 2"])).toBe("Freezer 1");
    expect(sugerirNomeFreezer(["Freezer 1", "FREEZER 2"])).toBe("Freezer 3");
  });
});
