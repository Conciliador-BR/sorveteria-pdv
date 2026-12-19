import { expect, test, type Page } from "@playwright/test";
import { credencial, motivoParaPular, VARIAVEIS_BANCO } from "./ambiente";
import { entrar, novaPagina } from "./telas";

// Aba Freezer do estoque, no Supabase de DESENVOLVIMENTO: cria um freezer "E2E …", anota sabores,
// usa −/+ e a correção, e no fim exclui o freezer (os sabores saem junto).

const SUFIXO = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
const FREEZER = `E2E Freezer ${SUFIXO}`;
const SABOR_LEVADO = `E2E Sabor ${SUFIXO}`;
const LOJA = "Loja (embaixo)";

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

  test("levar para a loja tira 1 daqui e põe 1 no freezer de baixo", async () => {
    const loja = () => page.getByRole("region", { name: LOJA });
    const lojaJaExistia = (await loja().count()) > 0;

    // O formulário pode já estar aberto (ficou assim desde o primeiro sabor): só abre se estiver fechado.
    if (!(await cartao().getByLabel("Sabor").isVisible())) await cartao().getByText("+ Adicionar sabor").click();
    await cartao().getByLabel("Sabor").fill(SABOR_LEVADO);
    await cartao().getByLabel("Embalagem").selectOption("caixa");
    await cartao().getByLabel("Quantidade", { exact: true }).fill("2");
    await cartao().getByRole("button", { name: "Adicionar sabor" }).click();
    const item = cartao().getByRole("listitem").filter({ hasText: SABOR_LEVADO });
    await expect(item).toContainText("2 caixas");

    await item.getByRole("button", { name: `Levar para a loja: 1 de ${SABOR_LEVADO} para ${LOJA}` }).click();
    await expect(item.getByText(`${SABOR_LEVADO}: 1 caixa foi para ${LOJA}. Aqui ficou 1 caixa.`)).toBeVisible();
    await expect(item).toContainText("1 caixa");
    const naLoja = loja().getByRole("listitem").filter({ hasText: SABOR_LEVADO });
    await expect(naLoja).toContainText("1 caixa");
    // No freezer de baixo o botão não aparece.
    await expect(naLoja.getByRole("button", { name: /Levar para a loja/ })).toHaveCount(0);

    // Limpa só o que o teste criou no freezer de baixo.
    if (lojaJaExistia) {
      await naLoja.getByText("Corrigir ou remover").click();
      await naLoja.getByRole("button", { name: `Remover do freezer: ${SABOR_LEVADO}` }).click();
      await naLoja.getByRole("button", { name: "Confirmar" }).click();
      await expect(naLoja).toHaveCount(0);
    } else {
      await loja().getByRole("button", { name: `Excluir freezer: ${LOJA}` }).click();
      await loja().getByRole("button", { name: "Confirmar" }).click();
      await expect(loja()).toHaveCount(0);
    }
  });

  test("exclui o freezer com confirmação", async () => {
    await cartao().getByRole("button", { name: `Excluir freezer: ${FREEZER}` }).click();
    await expect(cartao().getByText(`Excluir ${FREEZER} e os 2 sabores anotados nele?`)).toBeVisible();
    await expect(cartao().getByRole("button", { name: "Confirmar" })).toBeFocused();
    await cartao().getByRole("button", { name: "Confirmar" }).click();
    // O cartão some junto com o aviso: o sumiço é a confirmação.
    await expect(cartao()).toHaveCount(0);
  });
});
