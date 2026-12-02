# Portfólio — Lucas Marques

Site estático em Vite, sem framework. O conteúdo vive em arquivos de dados e o HTML de todas as
seções é gerado no build. O navegador recebe a página pronta e só baixa ~5 KB de JS para as interações.

```bash
npm install
npm run dev       # http://localhost:5173 (recarrega ao salvar conteúdo ou templates)
npm run build     # gera dist/
npm run preview   # serve dist/ localmente
```

## Estrutura

```
index.html                  # casca: <head>, fontes e os marcadores <!--app-body--> e <!--app-jsonld-->
vite.config.js              # plugin que troca os marcadores pelo HTML de src/render/page.js
src/
  content/                  # fonte única do conteúdo: edite aqui
    profile.js              #   dados pessoais, links, números do hero, camadas, sobre
    experience.js           #   experiência profissional
    cases.js                #   cases em destaque, cases compactos, notas dos repositórios
    stack.js                #   stack por camada (daily: true = uso no trabalho atual)
  render/                   # templates (funções puras que devolvem HTML)
    html.js                 #   html`` com escape automático, rich() para *ênfase* e **negrito**
    icons.js                #   sprite SVG único + icon(nome)
    components/             #   ui (cabeçalho de seção, chips, botões), diagramas, card de repositório
    sections/               #   uma seção por arquivo
    page.js                 #   monta a página e o JSON-LD
  client/                   # interações no navegador
    nav.js                  #   header com vidro ao rolar, barra de progresso, seção ativa
    menu.js                 #   menu móvel (aria-expanded, inert, Esc devolve o foco)
    reveal.js               #   revelação ao rolar (IntersectionObserver)
    pointer-light.js        #   luz que segue o cursor nos cartões e no hero
    copy.js                 #   copiar e-mail com retorno visual e aria-live
    github.js               #   repositórios ao vivo: skeleton, cache de sessão, timeout, erro e vazio
  styles/                   # tokens (paleta), base, layout, componentes, hero, seções
public/                     # favicon, currículo em PDF, robots.txt
```

O card de repositório (`render/components/repo-card.js`) é o mesmo no build e no navegador. Por isso
o skeleton ocupa exatamente o espaço dos cards reais.

## Paleta

| Token         | Cor       | Papel                                  |
| ------------- | --------- | -------------------------------------- |
| `--green-950` | `#051F20` | fundo                                  |
| `--green-900` | `#0B2B26` | superfícies                            |
| `--green-800` | `#163832` | elementos secundários                  |
| `--green-700` | `#235347` | destaques e superfícies intermediárias |
| `--sage-400`  | `#8EB69B` | acento                                 |
| `--mint-100`  | `#DAF1DE` | texto e áreas de contraste             |

As camadas do hero são as seis cores na ordem da paleta, do fundo (infra) à frente (interface).

## De onde vêm os números

Contados nos repositórios da empresa atual em 02/12/2026, em todas as branches e sem commits de merge:

- **810+ commits**: todos os meus commits (`git log --all --no-merges` pela minha identidade de autor), somando os repositórios da plataforma.
- **256/279** e **258/370**: meus commits sobre o total de commits do módulo de Câmbio e do módulo de CRM.
- **51 e 62 rotas**: decoradores de rota FastAPI em cada módulo.
- **1.400+ e 2.000+ testes**: funções `test_*` em cada módulo.

Para atualizar, refaça as contagens e edite `src/content/profile.js` e `src/content/cases.js`.
