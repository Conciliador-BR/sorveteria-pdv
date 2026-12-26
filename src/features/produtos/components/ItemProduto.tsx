import { Badge } from "@/components/ui/Badge";
import { LinhaExpansivel } from "@/components/ui/LinhaExpansivel";
import { pedeValorNaVenda } from "@/features/vendas/regras";
import { formatarReais } from "@/lib/dinheiro";
import type { ProdutoLista } from "../queries";
import { FotoProduto } from "./FotoProduto";
import { ProdutoForm } from "./ProdutoForm";

type ItemProdutoProps = {
  produto: ProdutoLista;
  categorias: { id: string; nome: string; ativo: boolean }[];
};

// Linha do produto no cartão da categoria; abre o formulário de edição na própria linha.
export function ItemProduto({ produto, categorias }: ItemProdutoProps) {
  const porPeso = produto.tipoVenda === "peso";
  return (
    <LinhaExpansivel
      resumo={
        <>
          <FotoProduto
            produto={produto}
            iniciaisDe={produto.nome}
            grupo={produto.categoria ?? "Sem categoria"}
            className="size-12 shrink-0 rounded-campo text-base ring-1 ring-borda"
          />
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="font-semibold">{produto.nome}</span>
            <span className="flex flex-wrap items-center gap-1.5">
              <Badge tom="neutro">{porPeso ? "Por peso" : "Unidade"}</Badge>
              {produto.codigo ? <span className="text-xs text-texto-suave">Cód. {produto.codigo}</span> : null}
              {produto.ativo ? null : <Badge tom="perigo">Inativo</Badge>}
              {produto.baixaAutomatica ? <Badge tom="primaria">Baixa automática</Badge> : null}
            </span>
          </span>
          <span className="font-bold text-primaria-escura tabular-nums">
            {pedeValorNaVenda(produto) ? "Valor na hora" : formatarReais(produto.precoCentavos)}
            {porPeso ? <span className="text-sm font-semibold text-texto-suave">/kg</span> : null}
          </span>
        </>
      }
    >
      <ProdutoForm produto={produto} categorias={categorias} />
    </LinhaExpansivel>
  );
}
