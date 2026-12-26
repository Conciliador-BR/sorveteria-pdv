import { describe, expect, it, vi } from "vitest";
import { ErroVenda, montarItens, type Tx } from "./operacoes";

vi.mock("server-only", () => ({}));

type Cadastro = { id: string; nome: string; tipoVenda: "unidade" | "peso"; precoCentavos: number; categoria: string | null };

const uva: Cadastro = { id: "uva", nome: "PICOLÉ UVA", tipoVenda: "unidade", precoCentavos: 500, categoria: "PICOLÉS" };
const coco: Cadastro = { ...uva, id: "coco", nome: "PICOLÉ COCO" };
const tentacao: Cadastro = { ...uva, id: "tentacao", nome: "PICOLÉ TENTAÇÃO", precoCentavos: 650 };
const agua: Cadastro = { ...uva, id: "agua", nome: "ÁGUA", categoria: "BEBIDAS" };

// Só a consulta do cadastro: select().from().leftJoin().where().
function txCom(cadastro: Cadastro[]) {
  const consulta = { from: () => consulta, leftJoin: () => consulta, where: async () => cadastro };
  return { select: () => consulta } as unknown as Tx;
}

describe("montarItens com a promoção de picolés", () => {
  it("expande os sabores em linhas do cadastro que somam R$ 10,00, sem mudar os itens normais", async () => {
    const itens = await montarItens(txCom([uva, coco, agua]), [{ promocaoPicole: ["uva", "coco", "uva"] }, { produtoId: "agua", quantidade: 2 }], "venda", "ana");
    const comum = { vendaId: "venda", tipoVenda: "unidade", pesoGramas: null, pesoPeloValor: false, lancadoPor: "ana" };
    expect(itens).toEqual([
      { ...comum, produtoId: "uva", nomeProduto: "PICOLÉ UVA", quantidade: 2, precoUnitarioCentavos: 334, totalCentavos: 667 },
      { ...comum, produtoId: "coco", nomeProduto: "PICOLÉ COCO", quantidade: 1, precoUnitarioCentavos: 333, totalCentavos: 333 },
      { ...comum, produtoId: "agua", nomeProduto: "ÁGUA", quantidade: 2, precoUnitarioCentavos: 500, totalCentavos: 1000 },
    ]);
  });

  it("recusa sabor fora da promoção, de outra categoria ou desativado", async () => {
    const pedir = (id: string) => montarItens(txCom([uva, tentacao, agua]), [{ promocaoPicole: ["uva", "uva", id] }], "venda", "ana");
    await expect(pedir("tentacao")).rejects.toThrow(ErroVenda);
    await expect(pedir("tentacao")).rejects.toThrow("PICOLÉ TENTAÇÃO não participa da promoção");
    await expect(pedir("agua")).rejects.toThrow("não participa da promoção");
    await expect(pedir("coco")).rejects.toThrow("não está mais disponível");
  });
});
