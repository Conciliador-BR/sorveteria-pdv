import { z } from "zod";
import { EMBALAGENS, QUANTIDADE_MAXIMA } from "./regras";

const id = z.uuid("Registro inválido. Recarregue a página.");
const quantidade = z.coerce
  .number({ error: "Informe a quantidade." })
  .int("Use número inteiro.")
  .min(0, "A quantidade não pode ser negativa.")
  .max(QUANTIDADE_MAXIMA, "Quantidade alta demais.");

export const idSchema = z.object({ id });

export const freezerSchema = z.object({
  nome: z.string().trim().min(1, "Dê um nome ao freezer.").max(40, "Use até 40 letras."),
});

export const saborSchema = z.object({
  freezerId: id,
  sabor: z.string().trim().min(1, "Informe o sabor.").max(60, "Use até 60 letras."),
  embalagem: z.enum(EMBALAGENS, { error: "Escolha o tipo." }),
  quantidade,
});

// Botões −1/+1 mandam `delta`; o campo "Corrigir" manda a quantidade contada.
export const deltaSchema = z.object({ id, delta: z.enum(["-1", "1"]).transform(Number) });
export const contagemSchema = z.object({ id, quantidade });
