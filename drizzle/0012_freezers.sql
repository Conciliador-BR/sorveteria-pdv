CREATE TYPE "public"."embalagem_freezer" AS ENUM('caixa', 'pote', 'picole', 'unidade');--> statement-breakpoint
CREATE TABLE "freezer_itens" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"freezer_id" uuid NOT NULL,
	"sabor" text NOT NULL,
	"embalagem" "embalagem_freezer" NOT NULL,
	"quantidade" integer NOT NULL,
	"atualizado_por" uuid NOT NULL,
	"atualizado_em" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "freezer_itens_quantidade_positiva" CHECK ("freezer_itens"."quantidade" >= 0)
);
--> statement-breakpoint
ALTER TABLE "freezer_itens" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "freezers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nome" text NOT NULL,
	"criado_em" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "freezers" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "freezer_itens" ADD CONSTRAINT "freezer_itens_freezer_id_freezers_id_fk" FOREIGN KEY ("freezer_id") REFERENCES "public"."freezers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "freezer_itens" ADD CONSTRAINT "freezer_itens_atualizado_por_funcionarios_id_fk" FOREIGN KEY ("atualizado_por") REFERENCES "public"."funcionarios"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "freezer_itens_sabor_unico" ON "freezer_itens" USING btree ("freezer_id",lower("sabor"),"embalagem");--> statement-breakpoint
CREATE UNIQUE INDEX "freezers_nome_unico" ON "freezers" USING btree (lower("nome"));