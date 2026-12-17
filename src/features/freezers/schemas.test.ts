import { describe, expect, it } from "vitest";
import { contagemSchema, saborSchema } from "./schemas";

const id = "00000000-0000-4000-8000-000000000000";

describe("quantidade do freezer", () => {
  it("campo vazio pede a quantidade em vez de virar zero", () => {
    const resultado = contagemSchema.safeParse({ id, quantidade: "" });
    expect(resultado.success).toBe(false);
    expect(resultado.error?.issues[0]?.message).toBe("Informe a quantidade.");
  });

  it("aceita zero e recusa negativo, fração e texto", () => {
    expect(contagemSchema.parse({ id, quantidade: "0" }).quantidade).toBe(0);
    expect(contagemSchema.safeParse({ id, quantidade: "-1" }).success).toBe(false);
    expect(contagemSchema.safeParse({ id, quantidade: "1.5" }).success).toBe(false);
    expect(contagemSchema.safeParse({ id, quantidade: "abc" }).success).toBe(false);
  });
});

describe("sabor", () => {
  it("junta espaços repetidos", () => {
    const dados = saborSchema.parse({ freezerId: id, sabor: "  Chocolate   belga ", embalagem: "caixa", quantidade: "2" });
    expect(dados.sabor).toBe("Chocolate belga");
    expect(dados.quantidade).toBe(2);
  });
});
