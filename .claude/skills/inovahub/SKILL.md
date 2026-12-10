---
name: inovahub
description: Identidade visual do InovaHub Jaboatão para vídeos — paleta Brasil (Verde Tecnológico #00D26A), fontes Exo 2 / Montserrat / Inter, logo animada (árvore que cresce), vinhetas de abertura e encerramento, legenda de nome, frase em destaque, número, título de seção e selo, em 16:9 e 9:16. Use sempre que editar, cortar ou montar qualquer vídeo do InovaHub (InovaMatch, programas, eventos, depoimentos), depois da skill padrao-edicao-video.
---

# Identidade visual InovaHub Jaboatão

Kit pronto em `inovahub/` (Remotion, usa a instalação da raiz). Prévia: `npm run studio -- inovahub`.
Fontes da identidade: guia `curso edicao/Inovahub/Guia de identidade visual InovaHub Jaboatão.png`,
site inovahubjaboatao.org e o vídeo institucional "Transformando Jaboatão na Pátria da Inovação".

## Usar num vídeo novo

1. `npm run novo -- <pasta>` e copie o kit:
   ```bash
   cp -R inovahub/src/marca <pasta>/src/
   cp -R inovahub/public/fontes inovahub/public/marca <pasta>/public/
   ```
2. Importe de `./marca/...` (`Abertura`, `Encerramento`, `LegendaNome`, `LogoFixa`, `FraseDestaque`,
   `NumeroDestaque`, `TituloSecao`, `SeloMarca`, `Fundo`, `Faixa`, `LogoAnimada`, `COR`, `FONTE`, `FRASES`).
3. Peças de lettering entram/saem sozinhas dentro da `<Sequence>` onde forem colocadas.
4. Todas se adaptam ao formato (detectam 9:16 pela altura > largura e respeitam as áreas livres das redes).

## Marca

| Item | Valor |
|---|---|
| Cor principal | Verde Tecnológico `#00D26A` (títulos, destaques, palavra-chave) |
| Apoio | Verde Escuro `#006A3D`, Verde Claro `#E6F9F0` |
| Secundárias | Azul Tecnológico `#0052CC`, Azul Petróleo `#003B4D` (fundos), Amarelo `#FFC300` |
| Contraste (só detalhe) | Grafite `#0D1117` (base escura), Lima `#ABFF00`, Ciano `#00E6FF`, Roxo `#7B2CFF`, Pink `#FF2D7A` |
| Títulos | Exo 2 800 (no CSS sempre com aspas: `'Exo 2'`, o nome tem número) |
| Rótulos | Montserrat 600, caixa alta, `letter-spacing 0.22em`, em verde |
| Texto/cargo | Inter 400–500 (é a fonte do site) |
| Elemento da marca | faixa com a paleta (`<Faixa>`); versão curta "bandeira" `FAIXA_BRASIL` (verde, amarelo, azul, verde escuro) |
| Grafismos | onda de pontos verde→ciano na base + rede de nós (conexão/ecossistema) |
| Fundo escuro | grafite com brilho petróleo no alto e verde escuro embaixo (padrão) |
| Fundo claro | quase branco com verde claro (`tema="claro"`) |

**Logo**: `public/marca/inovahub-claro.png` (texto preto, para fundo claro) e `inovahub-escuro.png`
(gerada a partir da clara, "inova" e "Jaboatão" em branco; mais limpa que a `logos/...-fundo-escuro.png`).
Animação: a árvore cresce de baixo para cima ("raízes no território, ramos tecnológicos"), "inova" se
revela, "hub" entra com mola, "Jaboatão" sobe. `semCidade` tira "Jaboatão"; `soSimbolo` só a árvore.

## Regras

- **Logo do InovaHub SEMPRE no vídeo inteiro** (pedido do usuário, 01/12/2026): `<LogoFixa />` (símbolo + "inovahub") centralizada na parte de baixo do 9:16 (base a 200 px do fim; no 16:9, canto inferior direito), do primeiro quadro até o encerramento (que já tem a logo grande). Deixe os letterings acima de y ≈ 1530.
- Verde sobre vídeo **sempre dentro de cartão escuro** (`rgba(13,17,23,0.82)` + blur); verde puro sobre
  parede clara some.
- Frase em destaque: linha 1 branca, linha 2 verde, caixa alta, palavras entram uma a uma, faixa bandeira
  embaixo. Texto reproduz a fala (padrão de edição).
- Roxo, pink, lima e ciano só em detalhe (faixa, grafismo), nunca como cor de título.
- Assinatura do encerramento: "Conectar para transformar." + `inovahubjaboatao.org`. Outras frases da
  marca em `FRASES` (hero, cta "Participe. Colabore. Transforme.", "Quem transforma um território? Todos.").
- Tom: aspiracional, frases curtas, verbos no imperativo; termos de startup em inglês são ok (Network,
  Pitch, Speed Networking).
- Vídeo institucional usa luz quente de evento e símbolos de Jaboatão (bandeira, brasão "Pela integridade
  da pátria"): cenas reais podem ter filtro levemente quente (`sepia` 0,06–0,08), seguindo o padrão de cor.
- Vinhetas não têm som próprio: usar trilha do vídeo (sem direitos) por baixo.

## Vídeo institucional (youtube.com/watch?v=GWmC-oFRvM0)

"InovaHub Jaboatão - Transformando Jaboatão na Pátria da Inovação", canal @InovaHubJaboatao.
Quadros vistos (miniatura e quadros a 25/50/75%), sem áudio nem legenda disponíveis:

- **Abre com a bandeira de Jaboatão tremulando** (miniatura): amarelo `#EBC348`, azul-marinho `#021C70`,
  branco, faixa verde `#20715E`; brasão com leões, coroa mural e lema "Pela integridade da pátria".
- **A árvore do brasão** (copa verde `#07783B`, tronco marrom, água azul `#478FC2` embaixo) é a origem
  da árvore da logo InovaHub: por isso a logo animada cresce como árvore. Vale ligar as duas numa
  transição (brasão → árvore da logo) em peças institucionais.
- **Cenas de ecossistema/networking**: gente em pé conversando, protótipos e tablets, parede de tijolo,
  varal de lâmpadas e luz quente (imagens com cara de banco/IA).
- **Patrimônio histórico de Jaboatão** (casarão eclético com janelas em arco) com filtro vintage forte,
  amarelado e saturado: aqui o "quente" é bem mais pesado que nas cenas de evento. Para cena de história
  da cidade dá para subir para `sepia` ~0,25–0,35; para gente/evento manter 0,06–0,08.
- O vídeo tem marca d'água de app de edição no canto: em material novo nunca deixar marca de ferramenta.
- Narrativa: passado (história e símbolos da cidade) → presente (pessoas, conexão, tecnologia) →
  "Pátria da Inovação", trocadilho com o lema do brasão.

## Composições de referência (`inovahub/src/Root.tsx`)

`Guia` (prancha still), e para cada formato `16x9` / `9x16`: `Abertura-*` (150 q), `AberturaClara-*`,
`Encerramento-*` (180 q), `TituloSecao-*` (90 q), `Letterings-*` (demo de legenda, frase, número e selo).
