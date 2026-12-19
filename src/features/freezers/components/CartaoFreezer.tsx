import { BotaoExcluir } from "@/components/ui/BotaoExcluir";
import { Card } from "@/components/ui/Card";
import { excluirFreezer } from "../actions";
import type { FreezerComItens } from "../queries";
import { ehFreezerDaLoja } from "../regras";
import { AdicionarSabor } from "./AdicionarSabor";
import { ItemFreezer } from "./ItemFreezer";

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
                <ItemFreezer item={item} podeLevarParaLoja={!ehFreezerDaLoja(freezer.nome)} />
              </li>
            ))}
          </ul>
        )}
        <AdicionarSabor freezerId={freezer.id} sabores={sabores} abertoNoInicio={freezer.itens.length === 0} />
        <BotaoExcluir
          acao={excluirFreezer}
          id={freezer.id}
          rotulo="Excluir freezer"
          nomeAcessivel={`Excluir freezer: ${freezer.nome}`}
          pergunta={freezer.itens.length === 0 ? `Excluir ${freezer.nome}?` : `Excluir ${freezer.nome} e ${freezer.itens.length === 1 ? "o sabor anotado" : `os ${freezer.itens.length} sabores anotados`} nele?`}
        />
      </section>
    </Card>
  );
}
