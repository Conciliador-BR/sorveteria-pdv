# Design e acessibilidade

> Estado em 17/12/2026: **modo caixa redesenhado** (barra branca com abas segmentadas, cupom claro na altura toda, cartões de produto com iniciais coloridas e selo de quantidade, pagamento em duas colunas, "Nova comanda" em aviso) e **fluidez** (esqueletos de carregamento em todas as rotas e entrada suave do conteúdo); **área logada clara** (menu lateral branco com quem está logado no pé, listas agrupadas num cartão com linhas expansíveis, títulos de cartão com ícone, campos com borda fina e dashboard com "Hoje" em destaque). Desde 19/10/2026: **visual moderno aplicado** (menu lateral azul-noite, botões em degradê, títulos em Plus Jakarta Sans, apresentação completa com hook e chamadas para ação). Tokens e componentes base desde 17/10/2026. Fonte de verdade dos valores: `src/app/globals.css` (bloco `@theme` do Tailwind) e os componentes em `src/components/ui/` e `src/components/layout/`. Este documento guarda a direção e as regras; quando um valor mudar, mude no código e só ajuste aqui a regra, sem copiar valores.

## Direção

- Público: funcionários no balcão (tablet ou computador, fila, mãos geladas ou molhadas) e o dono (celular e computador).
- Idioma: português do Brasil.
- Tom: "sorveteria de praia". Leve, alegre e colorido nos destaques, mas limpo e profissional. Fundo claro, cantos arredondados, botões grandes.
- Prioridade no balcão: o total da venda e o troco sempre grandes e legíveis; ações principais ("Cobrar", "Confirmar pagamento") com o maior destaque da tela.

## Sistema existente

**Tokens** em `src/app/globals.css`. A paleta padrão do Tailwind está desligada (`--color-*: initial`), então só existem as cores do projeto; o modo escuro automático do scaffold foi removido.

| Token (classe `bg-*`, `text-*`, `border-*`) | Papel |
|---|---|
| `primaria`, `primaria-escura`, `primaria-suave` | Azul-mar: botão principal, menu ativo, links; escura para hover, títulos e foco; suave para fundos de hover e avisos informativos |
| `secundaria`, `secundaria-escura`, `secundaria-suave` | Morango: botão "Cobrar" e destaques |
| `acento`, `acento-suave` | Manga: comandas abertas, avisos leves; sempre com texto `texto` por cima |
| `sucesso`, `sucesso-escuro`, `sucesso-suave` | Menta: preenchimento com texto `texto`; texto verde usa `sucesso-escuro` |
| `perigo`, `perigo-escuro`, `perigo-suave` | Framboesa: erros, falta no caixa, cancelar |
| `fundo`, `superficie`, `borda`, `borda-forte`, `texto`, `texto-suave` | Cinza-névoa, branco, névoa (divisórias), contorno de campo (3:1), grafite e grafite suave. Neutros frios para combinar com o azul-noite |
| `tinta`, `tinta-clara` | Azul-noite: painel do login, faixas escuras da apresentação e a categoria ativa da venda (o menu lateral e a gaveta ficaram claros em 17/12/2026). Sobre ela, texto branco (ou branco com 60% de opacidade ou mais) e foco em `acento` |

- Base: 16 px no toque (celular e tablet) e 75% (12 px) no computador, sempre que há mouse, em qualquer largura (`src/app/globals.css`). As medidas em px deste documento valem para a base de 16 px; use sempre `rem` para acompanharem. `text-xs` e `text-sm` têm piso de 10,5 e 11 px.
- Escala de texto: `text-xs` 12, `text-sm` 14, `text-base` 16, `text-xl` 20, `text-2xl` 24, `text-3xl` 32 e `text-total` 48 (total da venda e troco); `text-4xl` 40, `text-5xl` 56 e `text-6xl` 64 só nos títulos da apresentação. As demais classes de tamanho do Tailwind foram desligadas (não existe `text-lg`).
- Raios: `rounded-campo` 12, `rounded-botao` 14, `rounded-card` 20, `rounded-modal` 28. Sombras em azul-noite: `shadow-suave` (cards e campos), `shadow-elevada` (destaques, hover de card, login), `shadow-brilho-primaria` e `shadow-brilho-secundaria` (botões primário e "Cobrar").
- Animações: `animate-surgir` (entrada da primeira dobra) e `animate-flutuar` (cartões da ilustração) na apresentação; no sistema, `animate-aparecer` (fade de 180 ms: blocos novos da página, painel de pagamento), `animate-entrar` (item novo no cupom, troco), `animate-abrir` (avisos em `<dialog>`, com `open:`) e `animate-saltar` (selo de quantidade, marca de selecionado, confirmação da venda). Use sempre com `motion-safe:`. Só `opacity`/`transform`, sem `both`, para não deixar `transform` preso no elemento; transições com `transition` (lista do Tailwind), nunca `transition-all`.
- Fontes (via `next/font/google` em `src/app/layout.tsx`): `font-sans` = Inter (padrão do corpo; use `tabular-nums` em valores) e `font-titulo` = Plus Jakarta Sans, fonte variável (aplicada em `h1`–`h3` com peso 700 e espaçamento −0,02em).
- Foco: contorno global de 3 px em `primaria-escura` com afastamento de 2 px em `:focus-visible`. Movimento: transições de 150 ms, zeradas por `prefers-reduced-motion`.
- Degradês: botões vão de `primaria` a `primaria-escura` e de `secundaria` a `secundaria-escura` (texto branco passa nas duas pontas). A faixa colorida `from-primaria via-sucesso to-acento` é só decoração (topo dos cards do painel); nenhum texto fica sobre ela. Texto em degradê só em título grande (`from-secundaria to-primaria-escura`, 3:1 ou mais).
- Foco sobre azul-noite: botões em fundo escuro usam `focus-visible:outline-acento` (9,04:1), porque o contorno padrão `primaria-escura` some no escuro. Menu, gaveta e barras do sistema são claros e usam o contorno padrão.
- Campos (`Campo`, `Selecao`) e cartões de opção (radio) têm borda de 1 px em `borda-forte` (3,93:1, contorno de componente); o botão secundário usa borda de 1 px em `primaria` a 45%, mais forte no hover. Linhas de lista em vez de cartões soltos: um `Card` com `overflow-hidden p-0` e `LinhaExpansivel` dentro.
- Apresentação (`src/app/page.tsx` + `src/features/apresentacao/components/`): cabeçalho fixo com "Entrar", primeira dobra com promessa, "Acessar o sistema" e "Ver como funciona", ilustração da tela de vendas em HTML (`role="img"`, valores fictícios), antes/depois, recursos, três passos, faixa do painel do dono, dúvidas em `<details>` e chamada final.

**Componentes** (um por arquivo, sem regra de negócio):

- `src/components/ui/`: `Esqueleto` (bloco pulsando no lugar do conteúdo que carrega), `LinhaExpansivel` (linha de lista em `<details>` com "Editar" e seta que gira; abre o formulário na própria linha), `TituloCartao` (h2 de cartão com ícone num quadrado de cor suave), `Button` (variantes `primario`, `cobrar`, `secundario`, `perigo`, `fantasma`; tamanhos `md` 48 px e `lg` 64 px; `carregando` desabilita e troca o texto por `textoCarregando`; `estiloBotao()` estiliza um `Link`), `Campo` (rótulo, dica e erro ligados por `aria-describedby`/`aria-invalid`; `rotuloOculto` deixa o rótulo só para leitor de tela quando a tela já diz o que digitar, como na busca e no peso do cupom), `Card`, `Badge`, `Aviso` (erro com `role="alert"`, sucesso e info com `role="status"`), `Abas` (links `?aba=` com `aria-current`, em controle segmentado), `BotaoExcluir` (exclusão em dois toques: o primeiro pede confirmação, mostra a pergunta opcional e foca o "Confirmar").
- `src/components/layout/`: `CarregandoPagina` (esqueleto genérico de título, números e conteúdo), `AppShell` (link "Pular para o conteúdo"; a partir de 1024 px, menu lateral branco com a marca, os itens e, no pé, avatar, nome, papel e "Sair"; abaixo disso, barra superior com o botão da gaveta, a marca e "Sair", e a gaveta clara em `<dialog>` deslizando da esquerda com `animate-gaveta`), `ListaMenu`, `MenuCelular`, `Marca` e `PageHeader`. Os itens do menu vêm de `itensDoMenu` em `src/features/auth/menu.ts` (testado), conforme papel e permissões.

### Contrastes conferidos

Calculados pela fórmula de luminância relativa da WCAG 2.x em 17/10/2026; neutros refeitos em 25/10/2026, quando o fundo creme virou cinza frio. Mínimo AA: 4,5:1 para texto, 3:1 para contorno de componente e ícone.

| Par (texto/elemento sobre fundo) | Razão | Uso |
|---|---|---|
| branco sobre `primaria` | 4,80 | Botão primário, menu ativo |
| branco sobre `primaria-escura` | 7,73 | Hover do primário |
| branco sobre `secundaria` | 4,75 | Botão "Cobrar" |
| branco sobre `secundaria-escura` | 6,75 | Hover do "Cobrar" |
| branco sobre `perigo` / `perigo-escuro` | 5,35 / 6,84 | Botão de perigo e hover |
| `texto` sobre `fundo` / `superficie` | 13,42 / 14,66 | Texto principal |
| `texto-suave` sobre `fundo` / `superficie` | 5,72 / 6,25 | Texto secundário |
| `primaria-escura` sobre `superficie` / `fundo` | 7,73 / 7,07 | Títulos, botão secundário, anel de foco |
| `primaria-escura` sobre `primaria-suave` | 6,73 | Hover de menu, aviso informativo, badge |
| `perigo` sobre `perigo-suave` / `superficie` / `fundo` | 4,69 / 5,35 / 4,90 | Aviso de erro, erro do campo |
| `sucesso-escuro` sobre `sucesso-suave` | 5,40 | Aviso de sucesso, badge |
| `secundaria-escura` sobre `secundaria-suave` | 5,77 | Ícone de destaque da apresentação |
| `texto` sobre `acento` / `acento-suave` | 8,35 / 13,17 | Manga sempre com texto escuro |
| `texto` sobre `sucesso` | 7,00 | Menta sempre com texto escuro |
| `texto` sobre `borda` | 11,90 | Badge neutro |
| `borda-forte` sobre `superficie` / `fundo` | 3,67 / 3,36 | Contorno dos campos (não texto) |
| `secundaria` sobre `secundaria-suave` | 4,06 | Ícone de destaque (não texto) |
| branco sobre `tinta` (100% / 80% / 75% / 60%) | 15,89 / 10,53 / 9,40 / 6,53 | Textos das faixas escuras e da categoria ativa da venda |
| `acento` sobre `tinta` | 9,04 | Foco e destaques no escuro, ícone do item ativo (`tinta` sobre `acento`) |
| `tinta` sobre `sucesso` | 7,58 | Marcas de "ok" no escuro |
| `secundaria-escura` sobre `fundo` | 6,17 | Chapéu das seções da apresentação (`secundaria` daria 4,35) |
| `secundaria` sobre `fundo` | 4,35 | Só em título grande (texto em degradê) |
| branco sobre `sucesso-escuro` | 5,98 | Ponta do degradê da chamada final |

Ajustes feitos em relação à direção original: morango `#F0567A` dava 3,32:1 com branco e virou `secundaria` mais escura; framboesa `#D93A4A` dava 4,32:1 como texto sobre o fundo e foi escurecida; a areia `#EDE3D6` (1,27:1) ficou só para divisórias, e os campos ganharam `borda-forte`. Menta e manga com texto branco não passam (2,10 e 1,76) e por isso usam texto escuro. Em 25/10/2026 os neutros quentes (baunilha `#FBF7F2`, areia, chocolate) viraram cinzas frios porque o creme brigava com o azul-noite do menu.

Direção ainda não implementada:

- Modo escuro (área do dono, opcional): fundo `#15191C`, superfície `#1F2529`, texto `#F5EFE8`, primária `#3FB3D4`. Conferir contraste ao implementar.
- Espaçamento em múltiplos de 4 px (escala padrão do Tailwind).
- Ícones: Lucide (`lucide-react`). Logos das bandeiras em SVG local.

## Interação

Use HTML semântico, navegação por teclado, foco visível e contraste adequado. Dê nome a controles e campos. Erros de validação ficam junto do campo; operações assíncronas exibem espera e resultado. Respeite movimento reduzido.

Específico do produto:

- Alvo de toque mínimo de 48 × 48 px; teclas do teclado numérico na tela com 64 px. Exceção: categorias e botões das linhas do cupom na tela de venda têm 40 px, para caber mais na tela.
- Campo de dinheiro aceita digitação contínua em centavos (digitar `2580` mostra R$ 25,80).
- Botões de confirmação de pagamento ficam desabilitados e mostram "Salvando…" durante o envio, para impedir venda duplicada.
- Formulários com campos não controlados enviam com `useEnvioSemReset` (`src/lib/`; o pagamento e o lançamento na comanda usam estado controlado e não precisam): o React 19 apaga campos não controlados em todo `<form action>`, mesmo quando a action devolve erro; o hook evita isso e leva o foco ao primeiro campo inválido.
- Total, troco e "falta pagar" ficam em regiões `aria-live` sempre montadas, com rótulo e valor juntos (`aria-atomic`).
- Troco aparece em destaque assim que o valor recebido é digitado; valor insuficiente mostra o quanto falta, junto do campo.
- Ações destrutivas (cancelar venda, cancelar comanda, desativar funcionário) pedem confirmação e motivo.
- Animações de 150 a 200 ms, desligadas com `prefers-reduced-motion`.

## Layout e revisão

- Breakpoints: celular (área do dono), tablet a partir de 768 px (balcão: produtos e carrinho lado a lado, carrinho fixo ao rolar; comandas abertas numa faixa acima dos produtos, na tela Vender e comandas) e desktop a partir de 1280 px (mesmas duas colunas, mais largas).
- Modo caixa (`src/components/layout/PdvShell.tsx` + `AbasPdv`): tela cheia sem menu lateral, com uma barra branca fina no topo (ícone da marca, com o nome só a partir de 1280 px; situação "Caixa aberto desde…" numa pílula menta com quem está no caixa; abas Vender/Caixa em controle segmentado, a atual em branco elevado; "Sair Esc"). A barra não é fixa: no celular rola junto (situação na segunda linha); do tablet para cima a moldura ocupa exatamente a tela e a venda no balcão não rola a página. À esquerda, faixa fina de comandas (fichas em manga com rolagem lateral e borda que some aos poucos, e "Nova comanda", que abre o formulário num `<dialog>` com o foco no nome), busca com F2 dentro do campo, promoção de picolés como primeiro cartão da categoria PICOLÉS (`PromocaoPicoles`, escolha dos sabores num `<dialog>`), categorias em pílulas com contagem (a ativa em azul-noite) e a grade, a única parte que rola. Cartão de produto compacto (nome e preço em 14 px, colunas a partir de 136 px); a miniatura de 40 px só aparece quando há foto. Com itens no cupom, contorno morango e selo com a quantidade (unidades, ou copos no produto por peso, por `quantidadePorProduto`). À direita, o cupom "Venda atual" na altura toda: cabeçalho claro com a contagem, linhas enxutas (botões redondos de 40 px para quantidade e remover; no peso, controle segmentado Peso/Valor ao lado do campo), item novo entra com animação e a lista rola sozinha até ele; pé com total em 32 px e "Cobrar". Pagamento em duas colunas a partir do tablet: resumo (voltar, total, falta pagar, partes lançadas) e formas (cartões com ícone e marca de selecionado, atalhos de notas em grade, troco num painel menta). Confirmação com selo de conferido, total e troco lado a lado. Teclas (`useTeclasPdv`, ignoradas com um `<dialog>` aberto): F2 vai para a busca (também na comanda), F8 cobra, Enter lança o produto buscado e Esc abre a saída; um lembrete discreto em teclas claras fica no pé a partir de 1024 px. No celular tudo empilha e rola. O aviso de saída é um `<dialog>` com "Continuar vendendo" focado, "Fechar o caixa" e, só para o dono, "Sair sem fechar o caixa". Esc no campo de busca com texto só apaga a busca. A aba Caixa mostra três números em cartões (esperado na gaveta em destaque azul, total vendido e abertura) antes do detalhe, da sangria/suprimento e do fechamento.
- Carregamento: cada rota tem `loading.tsx` (genérico em `(sistema)` e na aba Caixa; desenho da venda em `/vender` e na comanda, por `CarregandoPdv`), então o clique responde na hora com um esqueleto. O `<main>` das duas molduras dá `animate-aparecer` a cada bloco novo (esqueleto ou conteúdo que chegou), para a troca não ser seca.
- Área logada: menu lateral claro (item atual em `primaria-suave` com barrinha azul e ícone em `primaria`), com quem está logado e "Sair" no pé; a barra superior só existe abaixo de 1024 px. Sem recolher o menu lateral e sem a situação do caixa (entra com o caixa). Listas de produtos, bandeiras e funcionários agrupam as linhas num cartão por grupo, com contagem em `Badge`; formulários à direita com `TituloCartao`. Dashboard: "Hoje" em degradê azul (texto branco), semana e mês em branco, estados vazios com ícone num quadro tracejado. Estoque: lançamentos com seta de entrada (menta) ou saída (framboesa), além do sinal + ou −.
- Estados a cobrir em cada tela: vazio (sem produtos, sem vendas, sem comandas), carregando, erro de rede e sem permissão.
- Revisão: rodar a skill `web-design-guidelines` nas telas antes de concluir cada PR de interface. Primeira revisão em 17/10/2026 (apresentação, entrar, área logada e componentes base); segunda em 17/10/2026 (caixa, venda, comandas, produtos, estoque, histórico e dashboard), com os achados corrigidos; terceira em 17/12/2026 (modo caixa redesenhado e esqueletos): `transition-all` trocado por `transition`, reticências nos placeholders e `overscroll-contain` no cupom e na grade.

## Manutenção

Mudanças visuais e de interação atualizam a fonte de tokens/componentes e esta orientação quando houver alteração de regra. Consulte as skills de UI instaladas nas revisões pertinentes.
