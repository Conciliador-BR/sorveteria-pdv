import "server-only";
import { asc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { freezerItens, freezers, funcionarios } from "@/db/schema";

// Freezers na ordem em que foram criados, cada um com os sabores em ordem alfabética.
export async function listarFreezers() {
  const db = getDb();
  const [lista, itens] = await Promise.all([
    db.select({ id: freezers.id, nome: freezers.nome }).from(freezers).orderBy(asc(freezers.criadoEm)).limit(50),
    db
      .select({
        id: freezerItens.id,
        freezerId: freezerItens.freezerId,
        sabor: freezerItens.sabor,
        embalagem: freezerItens.embalagem,
        quantidade: freezerItens.quantidade,
        atualizadoEm: freezerItens.atualizadoEm,
        atualizadoPor: funcionarios.nome,
      })
      .from(freezerItens)
      .innerJoin(funcionarios, eq(freezerItens.atualizadoPor, funcionarios.id))
      .orderBy(asc(freezerItens.sabor))
      .limit(2000),
  ]);
  return lista.map((freezer) => ({ ...freezer, itens: itens.filter((item) => item.freezerId === freezer.id) }));
}

export type FreezerComItens = Awaited<ReturnType<typeof listarFreezers>>[number];
export type ItemDoFreezer = FreezerComItens["itens"][number];
