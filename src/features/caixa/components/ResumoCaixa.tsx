import { Banknote, Clock, Receipt } from "lucide-react";
import { Aviso } from "@/components/ui/Aviso";
import { Card } from "@/components/ui/Card";
import { formatarReais } from "@/lib/dinheiro";
import type { ResumoCaixa as Resumo } from "../queries";
import { DataHora } from "./DataHora";
import { LinhaValor } from "./LinhaValor";
import { TotaisPorForma } from "./TotaisPorForma";

type ResumoCaixaProps = { abertoEm: Date; semFundo: boolean; resumo: Resumo };

// Situação do caixa aberto: três números em destaque (gaveta, vendido, abertura) e o detalhe logo abaixo.
export function ResumoCaixa({ abertoEm, semFundo, resumo }: ResumoCaixaProps) {
  return (
    <section aria-labelledby="titulo-resumo" className="flex flex-col gap-4">
      <h2 id="titulo-resumo" className="sr-only">
        Caixa aberto
      </h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {/* Branco sobre o degradê azul-mar: 4,80:1 na ponta mais clara. */}
        <div className="flex flex-col gap-1 rounded-card bg-linear-135 from-primaria to-primaria-escura p-5 text-superficie shadow-brilho-primaria">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Banknote aria-hidden="true" className="size-5" />
            Dinheiro esperado na gaveta
          </p>
          <p className="text-3xl font-extrabold tracking-tight tabular-nums">{formatarReais(resumo.esperadoCentavos)}</p>
        </div>
        <div className="flex flex-col gap-1 rounded-card bg-superficie p-5 shadow-suave ring-1 ring-borda">
          <p className="flex items-center gap-2 text-sm font-semibold text-texto-suave">
            <Receipt aria-hidden="true" className="size-5" />
            Total vendido
          </p>
          <p className="text-3xl font-extrabold tracking-tight tabular-nums">{formatarReais(resumo.pagamentos.total)}</p>
          <p className="text-sm text-texto-suave">{resumo.quantidadeVendas === 1 ? "1 venda" : `${resumo.quantidadeVendas} vendas`}</p>
        </div>
        <div className="flex flex-col gap-1 rounded-card bg-superficie p-5 shadow-suave ring-1 ring-borda">
          <p className="flex items-center gap-2 text-sm font-semibold text-texto-suave">
            <Clock aria-hidden="true" className="size-5" />
            Caixa aberto desde
          </p>
          <p className="text-xl font-bold tabular-nums">
            <DataHora valor={abertoEm} />
          </p>
          {semFundo ? <p className="text-sm text-texto-suave">Aberto sem fundo de troco</p> : null}
        </div>
      </div>

      {resumo.comandasAbertas > 0 ? (
        <Aviso tipo="info">
          {resumo.comandasAbertas === 1 ? "1 comanda aberta" : `${resumo.comandasAbertas} comandas abertas`} neste caixa. O caixa só fecha depois de cobrar ou cancelar.
        </Aviso>
      ) : null}

      <Card className="grid gap-6 p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <section aria-labelledby="titulo-gaveta">
          <h3 id="titulo-gaveta" className="mb-2 text-base">
            Gaveta
          </h3>
          <dl className="divide-y divide-borda">
            <LinhaValor rotulo={semFundo ? "Fundo de troco (aberto sem fundo)" : "Fundo de troco"} centavos={resumo.fundoCentavos} />
            <LinhaValor rotulo="+ Vendas em dinheiro" centavos={resumo.pagamentos.porForma.dinheiro} />
            <LinhaValor rotulo="+ Suprimentos" centavos={resumo.suprimentosCentavos} />
            <LinhaValor rotulo="− Sangrias" centavos={resumo.sangriasCentavos} />
            <LinhaValor rotulo="= Esperado na gaveta" centavos={resumo.esperadoCentavos} className="font-semibold text-primaria-escura" />
          </dl>
        </section>
        <TotaisPorForma pagamentos={resumo.pagamentos} />
      </Card>
    </section>
  );
}
