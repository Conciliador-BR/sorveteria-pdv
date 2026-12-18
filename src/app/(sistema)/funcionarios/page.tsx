import { UserPlus } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { TituloCartao } from "@/components/ui/TituloCartao";
import { LinhaExpansivel } from "@/components/ui/LinhaExpansivel";
import { exigirDono } from "@/features/auth/sessao";
import { EditarFuncionarioForm } from "@/features/funcionarios/components/EditarFuncionarioForm";
import { NovoFuncionarioForm } from "@/features/funcionarios/components/NovoFuncionarioForm";
import { listarFuncionarios } from "@/features/funcionarios/queries";
import { cn, iniciaisDoNome } from "@/lib/utils";

export const metadata: Metadata = { title: "Funcionários · Sorveteria PDV" };

const rotulosPermissao = [
  ["podeLancarEstoque", "Estoque"],
  ["podeGerenciarProdutos", "Produtos"],
  ["podeCancelarVenda", "Cancelar venda"],
  ["podeVerHistorico", "Histórico"],
] as const;

export default async function FuncionariosPage() {
  const dono = await exigirDono();
  const lista = await listarFuncionarios();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader titulo="Funcionários" descricao="Crie logins, ligue permissões e desative quem saiu." />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section aria-labelledby="titulo-equipe" className="flex flex-col gap-3">
          <h2 id="titulo-equipe" className="flex items-center gap-2 px-1 text-xl">
            Equipe
            <Badge tom="neutro">{lista.length}</Badge>
          </h2>
          <Card className="overflow-hidden p-0">
            {lista.map((funcionario) => (
              <LinhaExpansivel
                key={funcionario.id}
                resumo={
                  <>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full font-titulo font-bold",
                        funcionario.papel === "dono" ? "bg-linear-135 from-acento to-secundaria text-texto" : "bg-primaria-suave text-primaria-escura",
                      )}
                    >
                      {iniciaisDoNome(funcionario.nome)}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-semibold">{funcionario.nome}</span>
                        <span className="text-sm text-texto-suave">@{funcionario.usuario}</span>
                      </span>
                      <span className="flex flex-wrap items-center gap-1.5">
                        <Badge tom={funcionario.papel === "dono" ? "primaria" : "neutro"}>{funcionario.papel === "dono" ? "Dono" : "Funcionário"}</Badge>
                        {funcionario.ativo ? null : <Badge tom="perigo">Desativado</Badge>}
                        {funcionario.papel === "funcionario"
                          ? rotulosPermissao.filter(([campo]) => funcionario[campo]).map(([campo, rotulo]) => <Badge key={campo} tom="sucesso">{rotulo}</Badge>)
                          : null}
                      </span>
                    </span>
                  </>
                }
              >
                <EditarFuncionarioForm funcionario={funcionario} ehVoce={funcionario.id === dono.id} />
              </LinhaExpansivel>
            ))}
          </Card>
        </section>
        <section aria-labelledby="titulo-novo">
          <Card className="flex flex-col gap-4">
            <TituloCartao id="titulo-novo" icone={UserPlus}>
                Novo funcionário
              </TituloCartao>
            <NovoFuncionarioForm />
          </Card>
        </section>
      </div>
    </div>
  );
}
