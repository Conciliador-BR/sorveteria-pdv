import { BotaoExcluir } from "@/components/ui/BotaoExcluir";
import { Card } from "@/components/ui/Card";
import { excluirFreezer } from "../actions";
import type { FreezerComItens } from "../queries";
import { ItemFreezer } from "./ItemFreezer";
import { SaborForm } from "./SaborForm";

export function CartaoFreezer({ freezer, sabores }: { freezer: FreezerComItens; sabores: string[] }) {
  const idTitulo = `freezer-${freezer.id}`;
  return (
    <Card className="flex flex-col gap-4 p-4 sm:p-6">
      <section aria-labelledby={idTitulo} className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 id={idTitulo} className="text-xl font-semibold break-words">
            {freezer.nome}
          </h3>
          <span className="text-sm whitespace-nowrap text-texto-suave">
            {freezer.itens.length === 1 ? "1 sabor" : `${freezer.itens.length} sabores`}
          </span>
        </div>
        {freezer.itens.length === 0 ? (
          <p className="text-texto-suave">Nenhum sabor anotado ainda.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-borda">
            {freezer.itens.map((item) => (
              <li key={item.id} className="py-3 first:pt-0">
                <ItemFreezer item={item} />
              </li>
            ))}
          </ul>
        )}
        <details className="rounded-campo border-2 border-dashed border-borda p-3" open={freezer.itens.length === 0}>
          <summary className="inline-flex min-h-12 cursor-pointer items-center font-semibold text-primaria-escura">+ Adicionar sabor</summary>
          <div className="pt-3">
            <SaborForm freezerId={freezer.id} sabores={sabores} />
          </div>
        </details>
        <BotaoExcluir acao={excluirFreezer} id={freezer.id} rotulo="Excluir freezer" nomeAcessivel={`Excluir ${freezer.nome} e os sabores dele`} />
      </section>
    </Card>
  );
}
