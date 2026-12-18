import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { formatarReais } from "@/lib/dinheiro";
import { cn } from "@/lib/utils";

type CardFaturamentoProps = {
  titulo: string;
  icone: LucideIcon;
  /** Cartão principal (hoje): degradê azul-mar com texto branco (4,80:1 na ponta mais clara). */
  destaque?: boolean;
  faturamentoCentavos: number;
  quantidade: number;
  ticketMedioCentavos: number;
};

export function CardFaturamento({ titulo, icone: Icone, destaque = false, faturamentoCentavos, quantidade, ticketMedioCentavos }: CardFaturamentoProps) {
  return (
    <Card
      className={cn(
        "flex flex-col gap-3 p-5",
        destaque && "border-transparent bg-linear-135 from-primaria to-primaria-escura text-superficie shadow-brilho-primaria",
      )}
    >
      <h2 className={cn("flex items-center gap-2 font-sans text-sm font-semibold tracking-normal", destaque ? "text-superficie" : "text-texto-suave")}>
        <span
          aria-hidden="true"
          className={cn("grid size-8 place-items-center rounded-campo", destaque ? "bg-superficie/15" : "bg-primaria-suave text-primaria-escura")}
        >
          <Icone className="size-4.5" />
        </span>
        {titulo}
      </h2>
      <p className="font-titulo text-3xl font-extrabold tracking-tight tabular-nums">{formatarReais(faturamentoCentavos)}</p>
      <dl className={cn("flex flex-wrap gap-x-6 gap-y-1 border-t pt-3 text-sm", destaque ? "border-superficie/25" : "border-borda")}>
        <div className="flex gap-1">
          <dt className={destaque ? undefined : "text-texto-suave"}>Vendas:</dt>
          <dd className="font-semibold tabular-nums">{quantidade}</dd>
        </div>
        <div className="flex gap-1">
          <dt className={destaque ? undefined : "text-texto-suave"}>Ticket médio:</dt>
          <dd className="font-semibold tabular-nums">{formatarReais(ticketMedioCentavos)}</dd>
        </div>
      </dl>
    </Card>
  );
}
