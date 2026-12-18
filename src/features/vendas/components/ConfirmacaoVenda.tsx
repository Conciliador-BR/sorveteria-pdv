import Link from "next/link";
import { Check, Printer } from "lucide-react";
import type { ReactNode, Ref } from "react";
import { estiloBotao } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TotalDestaque } from "./TotalDestaque";

type ConfirmacaoVendaProps = {
  titulo: string;
  venda: { id: string; numero: number; totalCentavos: number; trocoCentavos: number };
  /** Ação seguinte: "Nova venda", "Voltar às comandas". */
  children: ReactNode;
  /** Para levar o foco ao título quando a confirmação aparece. */
  refTitulo?: Ref<HTMLHeadingElement>;
};

export function ConfirmacaoVenda({ titulo, venda, children, refTitulo }: ConfirmacaoVendaProps) {
  return (
    <Card className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 text-center motion-safe:animate-aparecer md:mt-6 md:p-8">
      <div role="status" className="flex flex-col items-center gap-2">
        <span aria-hidden="true" className="mb-2 grid size-20 place-items-center rounded-full bg-sucesso-suave ring-8 ring-sucesso-suave/50 motion-safe:animate-saltar">
          <Check className="size-10 text-sucesso-escuro" strokeWidth={3} />
        </span>
        <h2 ref={refTitulo} tabIndex={-1} className="text-3xl">
          {titulo}
        </h2>
        <p className="text-xl text-texto-suave">Venda nº {venda.numero}</p>
      </div>
      <div className="grid w-full gap-3 sm:grid-cols-2">
        <TotalDestaque rotulo="Total" centavos={venda.totalCentavos} aoVivo={false} className="items-center rounded-card bg-fundo p-4 ring-1 ring-borda" />
        <TotalDestaque
          rotulo="Troco"
          centavos={venda.trocoCentavos}
          tom="sucesso"
          aoVivo={false}
          className="items-center rounded-card bg-sucesso-suave p-4 ring-1 ring-sucesso"
        />
      </div>
      {children}
      {/* Recibo simples ou DANFE NFC-e, conforme Configurações; o diálogo de impressão abre sozinho. */}
      <Link href={`/comprovante/${venda.id}?imprimir=1`} className={estiloBotao({ variante: "secundario", tamanho: "lg", className: "w-full" })}>
        <Printer aria-hidden="true" className="size-5" />
        Imprimir comprovante
      </Link>
    </Card>
  );
}
