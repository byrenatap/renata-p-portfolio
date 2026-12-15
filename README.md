# Renata P. — Production Starter

Base de produção preparada a partir do protótipo aprovado no Figma Make.

## Stack preservada

- React 19
- TypeScript
- Vite
- Tailwind CSS 4

A stack foi mantida para evitar reescrever os componentes já gerados pelo Figma Make e reduzir o risco de perda de fidelidade visual. A configuração do Vite foi simplificada e removemos plugins internos do Figma Make que não pertencem à aplicação publicada.

## Estado atual do produto

Seções implementadas, em PT e EN:

1. Hero (`#inicio`)
2. Selected Work (`#projetos`)
3. Expertise (`#expertise`)
4. About (`#sobre`)
5. Contact (`#contato`) e rodapé

## Antes de publicar: canais de contato

Nenhum canal está configurado. Sem eles, o site funciona, mas ninguém consegue entrar em contato. Para configurar:

1. Crie o arquivo `.env` na raiz do projeto, copiando o `.env.example`.
2. Preencha somente os canais reais e confirmados. Deixe os demais vazios.

   | Variável | O que colocar |
   | --- | --- |
   | `VITE_CONTACT_EMAIL` | Só o endereço, sem `mailto:` |
   | `VITE_LINKEDIN_URL` | URL completa do perfil, em `https://` e no domínio linkedin.com |
   | `VITE_FIVERR_URL` | URL completa do perfil, em `https://` e no domínio fiverr.com |
   | `VITE_UPWORK_URL` | URL completa do perfil, em `https://` e no domínio upwork.com |

3. Gere um novo build com `npm run build` (ou reinicie o `npm run dev`). Os valores são lidos no build, então alterar o `.env` não muda um site já publicado.
4. Na hospedagem, cadastre as mesmas variáveis no painel do serviço e publique de novo. O `.env` fica fora do Git.
5. Abra a seção Contato, em PT e EN, e clique em cada canal para confirmar o destino.

Esses valores ficam visíveis para qualquer visitante do site. Não coloque senhas nem chaves em variáveis `VITE_*`.

Como o site se comporta:

- Canal vazio ou inválido aparece como "Em breve", sem link. No `npm run dev`, o console informa qual valor foi recusado.
- O botão principal abre o primeiro canal configurado, nesta ordem: e-mail, LinkedIn, Fiverr, Upwork. Sem nenhum canal, ele leva aos projetos.
- A validação fica em `src/config/contact.ts`.

## Idioma e link em inglês

Para enviar o site a clientes internacionais, acrescente `?lang=en` ao endereço. Também funciona com uma seção: `/?lang=en#projetos`.

O idioma é definido nesta ordem:

1. `?lang=en` ou `?lang=pt` no endereço.
2. Última escolha feita no seletor PT / EN, salva no navegador.
3. Português.

Ao trocar de idioma no seletor, o endereço é atualizado sem recarregar a página.

Limite conhecido: título, descrição e idioma mudam no navegador, mas a prévia do link em redes sociais e mensagens aparece sempre em português, mesmo com `?lang=en`. Esses serviços leem o HTML sem executar JavaScript.

## Hospedagem

- O site é estático. Publique o conteúdo de `dist/` na raiz do domínio.
- O build exige Node 20.19 ou mais recente da linha 20, ou 22.12 em diante (campo `engines` do `package.json`).
- O site tem uma única página. Não ative o redirecionamento de SPA (todas as rotas para `index.html`): sem ele, endereços inexistentes respondem 404, como devem. Reavalie quando houver páginas de estudo de caso.
- As fontes vêm do Google Fonts. Se a hospedagem usar Content Security Policy, libere `fonts.googleapis.com` e `fonts.gstatic.com`.

## Regras de conteúdo

- Não adicionar Oxente Delivery nem Espetinhos Limas e Silva: Renata informou que não desenvolveu esses projetos.
- Manter somente VERSO AI e 2047: REDE AURORA em Selected Work.
- O mockup do VERSO AI é ilustrativo, não uma captura real da aplicação.
- Representar exatamente dois especialistas no mockup do VERSO AI. Os nomes permanecem genéricos até confirmação.
- A imagem de 2047 é arte conceitual, não gameplay.
- Não inventar métricas, clientes, resultados, certificações, anos de experiência ou domínio técnico.
- Não inventar e-mail, telefone, LinkedIn, Fiverr ou Upwork. Contact deve usar canais reais somente depois de Renata fornecer/confirmar os endereços.
- Vue.js deve continuar identificado como tecnologia em estudo/desenvolvimento.

## Direção visual aprovada

Conceito: Editorial Digital — editorial minimalista com tipografia expressiva e elementos tridimensionais discretos.

Cores:
- Warm Paper: `#F4F2ED`
- Ink Black: `#171717`
- Stone: `#D4D0C8`
- Taupe: `#8B8175`
- Silver: `#AAAEB3`
- Charcoal: `#343434`

Variantes para textos pequenos sobre fundo claro (contraste mínimo de 4.5:1):
- Taupe Text: `#70675E`
- Silver Text: `#666B70`

Taupe e Silver originais continuam em títulos grandes, ícones e elementos decorativos. Não use as variantes sobre fundo escuro.

Tipografia:
- Space Grotesk — títulos
- Cormorant Garamond — contraste serifado/itálico
- Inter — textos
- IBM Plex Mono — metadados

## Movimento

Sistema único, sem dependências: CSS, IntersectionObserver e um só listener de scroll.

- Tempos e intensidade: `--motion-*` e `--parallax` em `src/index.css`.
- `Reveal` e `StaggerReveal` (`src/components/Reveal.tsx`): entradas `rise`, `line`, `fade` e `clip`.
- `src/motion/scroll.ts`: valores ligados ao scroll, gravados direto no DOM, só para o que está perto da tela.
- `src/motion/layers.tsx`: `ParallaxLayer`, `DarkSurface` e `ScrollProgress`.
- `src/motion/hooks.ts`: inclinação do Hero e botão magnético, só com mouse em telas de 1024px ou mais.
- Elementos movidos pelo scroll precisam do atributo `data-layer`.
- Com `prefers-reduced-motion`, todo o conteúdo aparece de imediato e nada se move com scroll ou mouse.

## Backlog de produção

- [x] Implementar About com base no briefing aprovado no histórico do projeto.
- [x] Implementar Contact com layout editorial e configuração de canais sem dados inventados.
- [x] Atualizar navegação PT/EN para cinco itens: Início, Projetos, Competências, Sobre, Contato / Home, Projects, Expertise, About, Contact.
- [x] Corrigir e validar todos os anchors (`#inicio`, `#projetos`, `#expertise`, `#sobre`, `#contato`).
- [x] Preservar os comportamentos de acessibilidade do menu mobile: Escape, foco inicial, ciclo de Tab, retorno de foco, mudança de breakpoint e `inert` quando fechado.
- [x] Testar layout em 1440, 1280, 1024, 820, 768, 390, 360 e 320 px.
- [x] Revisar textos longos e ausência de overflow horizontal.
- [x] Validar PT/EN em todas as seções.
- [x] Executar typecheck, build e revisar console.
- [ ] Definir o domínio e então adicionar `canonical`, `og:url`, `hreflang` (PT e EN), `sitemap.xml` e uma imagem Open Graph real. Todos exigem endereço absoluto.
- [ ] Preencher os canais de contato reais no `.env`.
- [ ] Substituir o favicon provisório se for criada uma marca gráfica definitiva.
- [x] Corrigir o contraste dos textos pequenos em Taupe e Silver sobre Warm Paper.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Validação:

```bash
npm run typecheck
npm run build
npm run preview
```

## Observações de migração

O `vite.config.ts` deste starter é uma configuração Vite padrão com React e Tailwind CSS 4. Ele substitui a configuração gerada pelo Figma Make, que continha plugins e integrações internos do ambiente de prototipagem.
