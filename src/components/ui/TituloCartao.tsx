import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Fundos suaves com o ícone em tom escuro da mesma cor (contrastes em docs/design.md).
const tons = {
  primaria: "bg-primaria-suave text-primaria-escura",
  secundaria: "bg-secundaria-suave text-secundaria-escura",
  acento: "bg-acento-suave text-texto",
  sucesso: "bg-sucesso-suave text-sucesso-escuro",
} as const;

type TituloCartaoProps = { id: string; icone: LucideIcon; tom?: keyof typeof tons; children: ReactNode };

// Título (h2) de cartão com ícone num quadrado colorido: formulários do sistema e da aba Caixa.
export function TituloCartao({ id, icone: Icone, tom = "primaria", children }: TituloCartaoProps) {
  return (
    <h2 id={id} className="flex items-center gap-2.5 text-xl">
      <span aria-hidden="true" className={cn("grid size-9 shrink-0 place-items-center rounded-campo", tons[tom])}>
        <Icone className="size-5" />
      </span>
      {children}
    </h2>
  );
}
