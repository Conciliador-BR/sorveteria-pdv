import { IceCreamCone } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { ProdutoLista } from "../queries";
import { ItemProduto } from "./ItemProduto";

type ListaProdutosProps = {
  produtos: ProdutoLista[];
  categorias: { id: string; nome: string; ativo: boolean }[];
};

// Agrupa na ordem que a consulta já devolve (ordem da categoria, depois nome).
function agruparPorCategoria(produtos: ProdutoLista[]) {
  const grupos = new Map<string, ProdutoLista[]>();
  for (const produto of produtos) {
    const nome = produto.categoria ?? "Sem categoria";
    const grupo = grupos.get(nome);
    if (grupo) grupo.push(produto);
    else grupos.set(nome, [produto]);
  }
  return [...grupos];
}

export function ListaProdutos({ produtos, categorias }: ListaProdutosProps) {
  if (produtos.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-2 border-dashed py-10 text-center">
        <span aria-hidden="true" className="mb-1 grid size-14 place-items-center rounded-full bg-primaria-suave text-primaria-escura">
          <IceCreamCone className="size-7" />
        </span>
        <p className="text-xl font-semibold">Nenhum produto cadastrado ainda</p>
        <p className="text-texto-suave">
          Crie as categorias (por exemplo, Picolés e Sorvete por kg) e depois cadastre o primeiro produto no formulário
          &ldquo;Novo produto&rdquo;.
        </p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {agruparPorCategoria(produtos).map(([categoria, itens]) => (
        <section key={categoria} aria-label={categoria} className="flex flex-col gap-2">
          <h3 className="flex items-center gap-2 px-1 text-base">
            {categoria}
            <Badge tom="neutro">{itens.length}</Badge>
          </h3>
          {/* Um cartão por categoria, com as linhas separadas por divisórias. */}
          <Card className="overflow-hidden p-0">
            {itens.map((produto) => (
              <ItemProduto key={produto.id} produto={produto} categorias={categorias} />
            ))}
          </Card>
        </section>
      ))}
    </div>
  );
}
