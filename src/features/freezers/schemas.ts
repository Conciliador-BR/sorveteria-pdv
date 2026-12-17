import { z } from "zod";
import { EMBALAGENS, QUANTIDADE_MAXIMA } from "./regras";

// Campo vazio vira "não informado" (o coerce puro transformaria "" em 0).
const numeroDoCampo = (valor: unknown) => (typeof valor === "string" ? (valor.trim() === "" ? undefined : Number(valor)) : valor);

const id = z.uuid("Registro inválido. Recarregue a página.");
const quantidade = z.preprocess(numeroDoCampo, z
  .number({ error: "Informe a quantidade." })
  .int("Use número inteiro.")
  .min(0, "A quantidade não pode ser negativa.")
  .max(QUANTIDADE_MAXIMA, "Quantidade alta demais."));

export const idSchema = z.object({ id });

export const freezerSchema = z.object({
  nome: z.string().normalize("NFC").trim().min(1, "Dê um nome ao freezer.").max(40, "Use até 40 letras.").transform((nome) => nome.replace(/\s+/g, " ")),
});

export const saborSchema = z.object({
  freezerId: id,
  // Espaços repetidos e acentos em formas diferentes não criam "outro" sabor.
  sabor: z.string().normalize("NFC").trim().min(1, "Informe o sabor.").max(60, "Use até 60 letras.").transform((sabor) => sabor.replace(/\s+/g, " ")),
  embalagem: z.enum(EMBALAGENS, { error: "Escolha a embalagem." }),
  quantidade,
});

// Botões −1/+1 mandam `delta`; o campo "Corrigir" manda a quantidade contada.
export const deltaSchema = z.object({ id, delta: z.enum(["-1", "1"]).transform(Number) });
export const contagemSchema = z.object({ id, quantidade });
