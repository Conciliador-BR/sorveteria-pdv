import { CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { LinhaExpansivel } from "@/components/ui/LinhaExpansivel";
import type { BandeiraLista } from "../queries";
import { rotuloTipoBandeira } from "../regras";
import { EditarBandeiraForm } from "./EditarBandeiraForm";

const tipos = ["debito", "credito"] as const;

// Bandeiras agrupadas por tipo, um cartão por tipo; cada linha abre o formulário de edição ali mesmo.
export function ListaBandeiras({ bandeiras }: { bandeiras: BandeiraLista[] }) {
  return (
    <div className="flex flex-col gap-5">
      {tipos.map((tipo) => {
        const lista = bandeiras.filter((bandeira) => bandeira.tipo === tipo);
        const idTitulo = `titulo-bandeiras-${tipo}`;
        return (
          <section key={tipo} aria-labelledby={idTitulo} className="flex flex-col gap-2">
            <h3 id={idTitulo} className="flex items-center gap-2 px-1 text-base">
              {rotuloTipoBandeira(tipo)}
              <Badge tom="neutro">{lista.length}</Badge>
            </h3>
            {lista.length === 0 ? (
              <p className="rounded-card border border-dashed border-borda-forte/50 px-4 py-6 text-center text-sm text-texto-suave">
                Nenhuma bandeira de {rotuloTipoBandeira(tipo).toLowerCase()} ainda.
              </p>
            ) : (
              <Card className="overflow-hidden p-0">
                {lista.map((bandeira) => (
                  <LinhaExpansivel
                    key={bandeira.id}
                    resumo={
                      <>
                        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-campo bg-fundo text-primaria-escura ring-1 ring-borda">
                          <CreditCard className="size-5" />
                        </span>
                        <span className="font-semibold">{bandeira.nome}</span>
                        {bandeira.ativo ? <Badge tom="sucesso">Ativa</Badge> : <Badge tom="perigo">Desativada</Badge>}
                      </>
                    }
                  >
                    <EditarBandeiraForm bandeira={bandeira} />
                  </LinhaExpansivel>
                ))}
              </Card>
            )}
          </section>
        );
      })}
    </div>
  );
}
