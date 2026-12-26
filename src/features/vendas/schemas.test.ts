import { describe, expect, it } from "vitest";
import { itensSchema } from "./schemas";

const produtoId = "6f1c2a4e-8b3d-4c5e-9f7a-1b2c3d4e5f60";

describe("itensSchema com a promoção de picolés", () => {
  const outroId = "7a2d3b5f-9c4e-4d6f-8a8b-2c3d4e5f6a71";

  it("aceita exatamente 3 sabores, repetidos ou não", () => {
    const item = { promocaoPicole: [produtoId, produtoId, outroId] };
    expect(itensSchema.parse([item])).toEqual([item]);
    for (const promocaoPicole of [[], [produtoId, outroId], [produtoId, produtoId, produtoId, outroId], [produtoId, outroId, "uva"]]) {
      expect(itensSchema.safeParse([{ promocaoPicole }]).success).toBe(false);
    }
  });

  it("não altera os formatos que já existiam", () => {
    const itens = [
      { produtoId, quantidade: 3, valorCentavos: 1000 },
      { produtoId, quantidade: 3 },
      { produtoId, pesoGramas: 350 },
      { produtoId, valorCentavos: 2000 },
    ];
    expect(itensSchema.parse(itens)).toEqual(itens);
  });
});

describe("itensSchema com valor da balança", () => {
  it("aceita valor inteiro de 1 centavo até R$ 100.000,00", () => {
    expect(itensSchema.safeParse([{ produtoId, valorCentavos: 1 }]).success).toBe(true);
    expect(itensSchema.safeParse([{ produtoId, valorCentavos: 10_000_000 }]).success).toBe(true);
  });

  it("guarda o valor digitado junto da quantidade", () => {
    const item = { produtoId, quantidade: 3, valorCentavos: 1000 };
    expect(itensSchema.parse([item])).toEqual([item]);
    expect(itensSchema.parse([{ produtoId, quantidade: 3 }])).toEqual([{ produtoId, quantidade: 3 }]);
  });

  it("recusa valor zero, quebrado ou acima do limite", () => {
    for (const valorCentavos of [0, 12.5, 10_000_001]) {
      expect(itensSchema.safeParse([{ produtoId, valorCentavos }]).success).toBe(false);
    }
  });
});
