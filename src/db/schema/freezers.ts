import { sql } from "drizzle-orm";
import { check, integer, pgEnum, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { funcionarios } from "./funcionarios";

// Anotação do que há em cada freezer (estoque de cima, loja embaixo). É contagem à mão,
// separada do saldo de produtos (`estoque_movimentos`): não entra em venda nem em valor de estoque.
export const freezers = pgTable("freezers", {
  id: uuid("id").primaryKey().defaultRandom(),
  nome: text("nome").notNull(),
  criadoEm: timestamp("criado_em", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("freezers_nome_unico").on(sql`lower(${t.nome})`)]).enableRLS();

export const embalagemFreezer = pgEnum("embalagem_freezer", ["caixa", "pote", "picole", "unidade"]);

export const freezerItens = pgTable("freezer_itens", {
  id: uuid("id").primaryKey().defaultRandom(),
  freezerId: uuid("freezer_id").notNull().references(() => freezers.id, { onDelete: "cascade" }),
  sabor: text("sabor").notNull(),
  embalagem: embalagemFreezer("embalagem").notNull(),
  quantidade: integer("quantidade").notNull(),
  atualizadoPor: uuid("atualizado_por").notNull().references(() => funcionarios.id, { onDelete: "restrict" }),
  atualizadoEm: timestamp("atualizado_em", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  check("freezer_itens_quantidade_positiva", sql`${t.quantidade} >= 0`),
  uniqueIndex("freezer_itens_sabor_unico").on(t.freezerId, sql`lower(${t.sabor})`, t.embalagem),
]).enableRLS();
