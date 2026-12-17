import { describe, expect, it } from "vitest";
import { formatarQuantidadeFreezer } from "./regras";

describe("formatarQuantidadeFreezer", () => {
  it("usa singular só para 1", () => {
    expect(formatarQuantidadeFreezer(1, "caixa")).toBe("1 caixa");
    expect(formatarQuantidadeFreezer(3, "caixa")).toBe("3 caixas");
    expect(formatarQuantidadeFreezer(0, "pote")).toBe("0 potes");
    expect(formatarQuantidadeFreezer(12, "picole")).toBe("12 picolés");
  });
});
