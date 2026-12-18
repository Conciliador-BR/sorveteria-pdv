import { ArrowDownLeft, ArrowUpRight, Inbox } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { MovimentoEstoque } from "../queries";
import { formatarQuantidade } from "../regras";

const rotulosMotivo: Record<MovimentoEstoque["motivo"], string> = {
  compra: "Compra",
  perda: "Perda / derreteu",
  consumo_interno: "Consumo interno",
  ajuste_contagem: "Ajuste de contagem",
  venda: "Venda",
  cancelamento: "Cancelamento de venda",
  outro: "Outro",
};

const formatoData = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });

export function ListaMovimentos({ movimentos }: { movimentos: MovimentoEstoque[] }) {
  if (movimentos.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-3 border-dashed py-10 text-center">
        <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-fundo text-texto-suave ring-1 ring-borda">
          <Inbox className="size-6" />
        </span>
        <p className="text-texto-suave">Nenhum lançamento ainda. O primeiro aparece aqui assim que for registrado.</p>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden p-0">
      <ul className="divide-y divide-borda">
        {movimentos.map((movimento) => {
          const entrou = movimento.quantidade > 0;
          const Seta = entrou ? ArrowDownLeft : ArrowUpRight;
          return (
            <li key={movimento.id} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-fundo">
              {/* Entrada em menta, saída em framboesa; o sinal + ou − no valor repete a informação sem depender da cor. */}
              <span
                aria-hidden="true"
                className={cn("grid size-10 shrink-0 place-items-center rounded-full", entrou ? "bg-sucesso-suave text-sucesso-escuro" : "bg-perigo-suave text-perigo")}
              >
                <Seta className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-semibold">{movimento.produto}</span>
                  <span className="text-sm text-texto-suave">{rotulosMotivo[movimento.motivo]}</span>
                </p>
                <p className="text-sm text-texto-suave">
                  {movimento.funcionario} · <time dateTime={movimento.criadoEm.toISOString()}>{formatoData.format(movimento.criadoEm).replace(",", "")}</time>
                  {movimento.observacao ? ` · ${movimento.observacao}` : null}
                </p>
              </div>
              <span className={cn("shrink-0 font-bold tabular-nums", entrou ? "text-sucesso-escuro" : "text-perigo")}>
                {entrou ? "+" : "−"}
                {formatarQuantidade(Math.abs(movimento.quantidade), movimento.tipoVenda)}
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
