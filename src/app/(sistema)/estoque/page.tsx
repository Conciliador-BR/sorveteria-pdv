import { ClipboardPen } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Abas } from "@/components/ui/Abas";
import { Card } from "@/components/ui/Card";
import { TituloCartao } from "@/components/ui/TituloCartao";
import { exigirPermissao } from "@/features/auth/sessao";
import { ABAS, lerAba } from "@/features/estoque/abas";
import { LancamentoForm } from "@/features/estoque/components/LancamentoForm";
import { ListaMovimentos } from "@/features/estoque/components/ListaMovimentos";
import { TabelaSaldos } from "@/features/estoque/components/TabelaSaldos";
import { listarSaldos, listarUltimosMovimentos } from "@/features/estoque/queries";
import { AbaFreezers } from "@/features/freezers/components/AbaFreezers";

export const metadata: Metadata = { title: "Estoque · Sorveteria PDV" };

export default async function EstoquePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await exigirPermissao("pode_lancar_estoque");
  const aba = lerAba((await searchParams).aba);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader titulo="Estoque" descricao="Saldo por produto, entradas, saídas e ajustes de contagem. Na aba Freezer, o que há em cada freezer." />
      <Abas caminho="/estoque" abas={ABAS} atual={aba} rotulo="Partes do estoque" />
      {aba === "produtos" ? <AbaProdutos /> : <AbaFreezers />}
    </div>
  );
}

async function AbaProdutos() {
  const [saldos, movimentos] = await Promise.all([listarSaldos(), listarUltimosMovimentos()]);

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section aria-labelledby="titulo-saldos" className="flex flex-col gap-3">
          <h2 id="titulo-saldos" className="text-xl font-semibold">
            Saldos
          </h2>
          <p className="text-sm text-texto-suave">Valor calculado pelo preço de venda de cada produto. Saldo negativo conta como zero.</p>
          <TabelaSaldos saldos={saldos} />
        </section>
        <section aria-labelledby="titulo-lancamento">
          <Card className="flex flex-col gap-4">
            <TituloCartao id="titulo-lancamento" icone={ClipboardPen}>
                Novo lançamento
              </TituloCartao>
            <LancamentoForm produtos={saldos} />
          </Card>
        </section>
      </div>
      <section aria-labelledby="titulo-movimentos" className="flex flex-col gap-3">
        <h2 id="titulo-movimentos" className="text-xl font-semibold">
          Últimos lançamentos
        </h2>
        <ListaMovimentos movimentos={movimentos} />
      </section>
    </>
  );
}
