import { expect, test, type Page } from "@playwright/test";
import { credencial, motivoParaPular, VARIAVEIS_BANCO } from "./ambiente";
import { entrar, novaPagina } from "./telas";

// Aba Freezer do estoque, no Supabase de DESENVOLVIMENTO: cria um freezer "E2E …", anota sabores,
// usa −/+ e a correção, e no fim exclui o freezer (os sabores saem junto).

const FREEZER = `E2E Freezer ${new Date().toISOString().replace(/\D/g, "").slice(0, 14)}`;

test.describe("aba Freezer do estoque", () => {
  const motivo = motivoParaPular([...VARIAVEIS_BANCO, "E2E_DONO_USUARIO", "E2E_DONO_SENHA"]);
  test.skip(motivo !== undefined, motivo);
  test.describe.configure({ mode: "serial", timeout: 90_000 });

  let page: Page;

  test.beforeAll(async ({ browser }, testInfo) => {
    page = await novaPagina(browser, testInfo);
    await entrar(page, credencial("E2E_DONO"));
  });

  test.afterAll(async () => {
    await page?.context().close();
  });

  const cartao = () => page.getByRole("region", { name: FREEZER });

  test("abas: Produtos é a padrão e Freezer abre pela navegação", async () => {
    await page.goto("/estoque");
    const abas = page.getByRole("navigation", { name: "Partes do estoque" });
    await expect(abas.getByRole("link", { name: "Produtos" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("heading", { name: "Saldos" })).toBeVisible();
    await abas.getByRole("link", { name: "Freezer" }).click();
    await expect(page).toHaveURL(/aba=freezer/);
    await expect(page.getByRole("heading", { name: "Novo freezer" })).toBeVisible();
  });

  test("cria um freezer", async () => {
    await page.getByLabel("Nome do freezer").fill(FREEZER);
    await page.getByRole("button", { name: "+ Novo freezer" }).click();
    await expect(page.getByText(`${FREEZER} criado.`)).toBeVisible();
    await expect(cartao()).toContainText("Nenhum sabor anotado ainda.");
  });

  test("anota sabores e soma o sabor repetido", async () => {
    const form = cartao();
    await form.getByLabel("Sabor").fill("Morango");
    await form.getByLabel("Embalagem").selectOption("caixa");
    await form.getByLabel("Quantidade", { exact: true }).fill("3");
    await form.getByRole("button", { name: "Adicionar sabor" }).click();
    await expect(form.getByText("Morango anotado: 3 caixas.")).toBeVisible();

    await form.getByLabel("Sabor").fill("morango");
    await form.getByLabel("Quantidade", { exact: true }).fill("2");
    await form.getByRole("button", { name: "Adicionar sabor" }).click();
    await expect(form.getByText("Somado ao Morango que já estava: agora 5 caixas.")).toBeVisible();
    await expect(form.getByRole("listitem").filter({ hasText: "Morango" })).toContainText("5 caixas");
  });

  test("−1 e +1 mudam a quantidade, e a correção grava o número contado", async () => {
    const item = cartao().getByRole("listitem").filter({ hasText: "Morango" });
    await item.getByRole("button", { name: "Tirar 1 de Morango" }).click();
    await expect(item).toContainText("4 caixas");
    await item.getByRole("button", { name: "Pôr 1 de Morango" }).click();
    await expect(item).toContainText("5 caixas");

    await item.getByText("Corrigir ou remover").click();
    await item.getByLabel("Quantidade contada").fill("");
    await item.getByRole("button", { name: "Salvar" }).click();
    await expect(item.getByText("Informe a quantidade.")).toBeVisible();
    await item.getByLabel("Quantidade contada").fill("0");
    await item.getByRole("button", { name: "Salvar" }).click();
    await expect(item).toContainText("Acabou");
    await expect(item.getByText("Quantidade salva.")).toBeVisible();
  });

  test("exclui o freezer com confirmação", async () => {
    await cartao().getByRole("button", { name: `Excluir freezer: ${FREEZER}` }).click();
    await expect(cartao().getByText(`Excluir ${FREEZER} e o sabor anotado nele?`)).toBeVisible();
    await expect(cartao().getByRole("button", { name: "Confirmar" })).toBeFocused();
    await cartao().getByRole("button", { name: "Confirmar" }).click();
    // O cartão some junto com o aviso: o sumiço é a confirmação.
    await expect(cartao()).toHaveCount(0);
  });
});
