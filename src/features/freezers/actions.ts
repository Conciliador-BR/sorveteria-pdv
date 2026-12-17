"use server";

import { and, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { violouUnico } from "@/db/erros";
import { freezerItens, freezers } from "@/db/schema";
import { exigirPermissao } from "@/features/auth/sessao";
import { errosPorCampo, lerFormulario, proximoEnvio, type EstadoFormulario } from "@/lib/formulario";
import { formatarQuantidadeFreezer, QUANTIDADE_MAXIMA } from "./regras";
import { contagemSchema, deltaSchema, freezerSchema, idSchema, saborSchema } from "./schemas";

// Anotação dos freezers: quem lança estoque pode mexer. Não altera o saldo de produtos.

const CAMINHO = "/estoque";
const NAO_ENCONTRADO = "Registro não encontrado. Recarregue a página.";

export async function criarFreezer(anterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  await exigirPermissao("pode_lancar_estoque");
  const envio = proximoEnvio(anterior);
  const dados = freezerSchema.safeParse(lerFormulario(formData));
  if (!dados.success) return { campos: errosPorCampo(dados.error), envio };

  try {
    await getDb().insert(freezers).values(dados.data);
  } catch (erro) {
    if (violouUnico(erro)) return { campos: { nome: "Já existe um freezer com esse nome." }, envio };
    throw erro;
  }
  revalidatePath(CAMINHO);
  return { ok: `${dados.data.nome} criado. Agora adicione os sabores.`, envio };
}

export async function excluirFreezer(anterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  await exigirPermissao("pode_lancar_estoque");
  const envio = proximoEnvio(anterior);
  const dados = idSchema.safeParse(lerFormulario(formData));
  if (!dados.success) return { erro: NAO_ENCONTRADO, envio };

  // Os sabores do freezer saem junto (cascade).
  const apagados = await getDb().delete(freezers).where(eq(freezers.id, dados.data.id)).returning({ id: freezers.id });
  if (apagados.length === 0) return { erro: NAO_ENCONTRADO, envio };
  revalidatePath(CAMINHO);
  return { ok: "Freezer excluído.", envio };
}

// Sabor que já está no freezer com a mesma embalagem soma à quantidade anotada.
export async function adicionarSabor(anterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const funcionario = await exigirPermissao("pode_lancar_estoque");
  const envio = proximoEnvio(anterior);
  const dados = saborSchema.safeParse(lerFormulario(formData));
  if (!dados.success) return { campos: errosPorCampo(dados.error), envio };
  const { freezerId, sabor, embalagem, quantidade } = dados.data;

  const resultado = await getDb().transaction(async (tx) => {
    // Trava o freezer: dois envios do mesmo sabor ao mesmo tempo não criam linha duplicada.
    const [freezer] = await tx.select({ id: freezers.id }).from(freezers).where(eq(freezers.id, freezerId)).for("update").limit(1);
    if (!freezer) return null;
    const mesmoSabor = and(eq(freezerItens.freezerId, freezerId), eq(freezerItens.embalagem, embalagem), sql`lower(${freezerItens.sabor}) = lower(${sabor})`);
    const [somado] = await tx
      .update(freezerItens)
      .set({ quantidade: sql`least(${freezerItens.quantidade} + ${quantidade}, ${QUANTIDADE_MAXIMA})`, atualizadoPor: funcionario.id, atualizadoEm: sql`now()` })
      .where(mesmoSabor)
      .returning({ sabor: freezerItens.sabor, quantidade: freezerItens.quantidade });
    if (somado) return { ...somado, somou: true };
    await tx.insert(freezerItens).values({ freezerId, sabor, embalagem, quantidade, atualizadoPor: funcionario.id });
    return { sabor, quantidade, somou: false };
  });

  if (!resultado) return { erro: NAO_ENCONTRADO, envio };
  revalidatePath(CAMINHO);
  const total = formatarQuantidadeFreezer(resultado.quantidade, embalagem);
  return { ok: resultado.somou ? `Somado ao ${resultado.sabor} que já estava: agora ${total}.` : `${sabor} anotado: ${total}.`, envio };
}

// Botões −1/+1: a soma é feita no banco, então dois toques seguidos (ou dois aparelhos) não se
// sobrescrevem. Nunca fica negativo nem passa do máximo; −1 com zero não grava nada.
export async function somarUm(anterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const funcionario = await exigirPermissao("pode_lancar_estoque");
  const envio = proximoEnvio(anterior);
  const dados = deltaSchema.safeParse(lerFormulario(formData));
  if (!dados.success) return { erro: "Não deu para mudar a quantidade. Recarregue a página.", envio };
  const { id, delta } = dados.data;

  const [item] = await getDb().select({ quantidade: freezerItens.quantidade }).from(freezerItens).where(eq(freezerItens.id, id)).limit(1);
  if (!item) return { erro: NAO_ENCONTRADO, envio };
  if (delta < 0 && item.quantidade === 0) return { envio };
  await getDb()
    .update(freezerItens)
    .set({
      quantidade: sql`least(greatest(${freezerItens.quantidade} + ${delta}, 0), ${QUANTIDADE_MAXIMA})`,
      atualizadoPor: funcionario.id,
      atualizadoEm: sql`now()`,
    })
    .where(eq(freezerItens.id, id));
  revalidatePath(CAMINHO);
  return { envio };
}

// "Corrigir": grava o número contado.
export async function corrigirQuantidade(anterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const funcionario = await exigirPermissao("pode_lancar_estoque");
  const envio = proximoEnvio(anterior);
  const dados = contagemSchema.safeParse(lerFormulario(formData));
  if (!dados.success) return { campos: errosPorCampo(dados.error), envio };

  const alterados = await getDb()
    .update(freezerItens)
    .set({ quantidade: dados.data.quantidade, atualizadoPor: funcionario.id, atualizadoEm: sql`now()` })
    .where(eq(freezerItens.id, dados.data.id))
    .returning({ id: freezerItens.id });
  if (alterados.length === 0) return { erro: NAO_ENCONTRADO, envio };
  revalidatePath(CAMINHO);
  return { ok: "Quantidade salva.", envio };
}

export async function removerSabor(anterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  await exigirPermissao("pode_lancar_estoque");
  const envio = proximoEnvio(anterior);
  const dados = idSchema.safeParse(lerFormulario(formData));
  if (!dados.success) return { erro: NAO_ENCONTRADO, envio };

  const apagados = await getDb().delete(freezerItens).where(eq(freezerItens.id, dados.data.id)).returning({ id: freezerItens.id });
  if (apagados.length === 0) return { erro: NAO_ENCONTRADO, envio };
  revalidatePath(CAMINHO);
  return { ok: "Sabor removido do freezer.", envio };
}
