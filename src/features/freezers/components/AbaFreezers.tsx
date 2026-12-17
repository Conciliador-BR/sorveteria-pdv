import { Card } from "@/components/ui/Card";
import { listarFreezers } from "../queries";
import { sugerirNomeFreezer } from "../regras";
import { CartaoFreezer } from "./CartaoFreezer";
import { NovoFreezerForm } from "./NovoFreezerForm";

export async function AbaFreezers() {
  const freezers = await listarFreezers();
  // Grafias já usadas, para sugerir ao digitar e não virar "morango" e "Morango" em freezers diferentes.
  const sabores = [...new Set(freezers.flatMap((freezer) => freezer.itens.map((item) => item.sabor)))].sort((a, b) => a.localeCompare(b, "pt-BR"));

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <section aria-labelledby="titulo-freezers" className="flex flex-col gap-3">
        <h2 id="titulo-freezers" className="text-xl font-semibold">
          Freezers ({freezers.length})
        </h2>
        <p className="text-sm text-texto-suave">Anote os sabores e quantidades de cada freezer. Esta anotação não muda o saldo dos produtos.</p>
        {freezers.length === 0 ? (
          <Card>
            <p className="font-semibold">Nenhum freezer ainda.</p>
            <p className="text-texto-suave">Crie o primeiro em “Novo freezer” e depois adicione os sabores.</p>
          </Card>
        ) : (
          <ul className="grid gap-4 2xl:grid-cols-2">
            {freezers.map((freezer) => (
              <li key={freezer.id}>
                <CartaoFreezer freezer={freezer} sabores={sabores} />
              </li>
            ))}
          </ul>
        )}
      </section>
      <section aria-labelledby="titulo-novo-freezer">
        <Card className="flex flex-col gap-4">
          <h2 id="titulo-novo-freezer" className="text-xl font-semibold">
            Novo freezer
          </h2>
          <NovoFreezerForm sugestao={sugerirNomeFreezer(freezers.map((freezer) => freezer.nome))} />
        </Card>
      </section>
    </div>
  );
}
