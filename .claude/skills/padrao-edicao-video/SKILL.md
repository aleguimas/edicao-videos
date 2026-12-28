---
name: padrao-edicao-video
description: Regras-base que valem para TODA edição de vídeo deste projeto — formato (9:16 1080x1920 para redes sociais, 16:9 1920x1080 para conteúdo longo), voz e sentido da fala preservados, volume ajustado sem distorcer (ganho linear, -15,5 LUFS, pico ≤ -1,5 dBTP) e filtro de cor aplicado junto à imagem para manter luz natural. Consulte sempre que começar a editar, cortar, montar ou finalizar qualquer vídeo, antes da skill específica do tipo de vídeo (corte, depoimento, workshop, visita técnica, conteúdo Simplí).
---

# Padrão de edição de vídeo

Regra do usuário (27/11/2026). Vale para **todo** vídeo, junto com a skill específica do tipo
(`corte-guimas`, `depoimento-guimas`, `video-workshop-guimas`, `visita-tecnica-guimas`,
`video-conteudo-simpli`, `telas-mobile-agentic-office`). Se a skill específica tiver um valor próprio
(ex.: um `FILTRO_COR` já aprovado), use o dela; estas regras são o mínimo que nunca pode faltar.
Antes de escrever código Remotion, carregue a skill `remotion-best-practices`.

## 1. Formato: decida antes de tudo

| Destino | Formato | Resolução |
|---|---|---|
| Redes sociais: Reels, TikTok, Shorts, Stories, corte, depoimento, resumo curto | **9:16** | 1080x1920, 30 fps, H.264 |
| Conteúdo mais longo: YouTube (vídeo normal), aula, módulo, palestra ou workshop completo, webinar | **16:9** | 1920x1080, 30 fps, H.264 |

- Se o pedido não deixar claro qual dos dois, **pergunte** antes de montar a composição.
- Mesmo material nos dois formatos = duas composições (não estique nem esprema um no outro).
- 9:16 a partir de origem 16:9: recorte com câmera que acompanha a pessoa, nunca barras pretas nem
  imagem esticada. 16:9 a partir de origem vertical: fundo desfocado do próprio vídeo ou moldura.
- Celular em pé costuma vir 1920x1080 **com rotação de 90°**: confira a rotação com `ffprobe` antes
  de decidir recorte.
- Em 9:16, deixe livres as áreas da interface das redes para texto e rostos importantes: **130 px no
  topo** (o título começa em ~140 px, como nos Reels aprovados), **380 px na base** (nada de selo,
  legenda ou cartão abaixo de 1540 px: ali ficam perfil, legenda do post e música) e **140 px à
  direita entre 960 e 1540 px** (coluna de curtir/comentar/compartilhar). A `checar-entrega` mede isso.

## 2. Voz e sentido da fala: preservar

- **Não altere a voz**: nada de mudar tom, velocidade, timbre, voz sintética por cima ou remoção de
  ruído agressiva que deixe a voz metálica.
- **Não mude o sentido**: corte só pausas, repetições, "é…", tropeços e silêncios longos. Nunca junte
  pedaços de frases diferentes para criar uma frase que a pessoa não disse, nem corte um "não", uma
  ressalva ou um número que muda o significado.
- Leia a transcrição do trecho antes e depois do corte e confirme que a ideia continua a mesma.
- Bruto com roteiro e várias tomadas ("de novo", frases refeitas, gaguejos): rode a skill
  `limpar-tomadas` antes de montar. Ela propõe os cortes para aprovar e entrega os trechos que ficam.
- Legendas e frases em destaque reproduzem o que foi dito (pode resumir em palavras-chave, sem
  inventar afirmação).
- Emendas com rampa curta de volume (2–3 frames) para não dar clique; não corte no meio de palavra.

## 3. Volume: ajustar sem distorcer

- **Só ganho linear** na voz, por arquivo/tomada/trecho. **Nada de compressor nem limitador** sem o
  usuário pedir (se o pico não deixar chegar ao alvo, iguale os trechos entre si e **ofereça** um
  limitador leve).
- Alvo: **-15,5 LUFS integrado, pico ≤ -1,5 dBTP**. Celular costuma gravar com pico perto de 0 dB, então
  o ganho pode sair negativo: está certo.
- Cada pessoa/tomada recebe o próprio ganho para todas chegarem ao mesmo volume.
- Trilha sempre **abaixo da voz** (≈ 12 dB abaixo sob a fala) e a descida da trilha termina **antes**
  da voz entrar.
- Original já clipado (distorcido na gravação) não tem conserto: avise o usuário.
- Medição (o ffmpeg do Remotion não tem `ebur128`):
  ```bash
  npx remotion ffmpeg -hide_banner -i <arquivo> -af loudnorm=print_format=json -f null - 2>&1 | tail -12
  ```
  Confira `input_i` (≈ -15,5) e `input_tp` (< -1,5). Meça o mix final, não só a voz.

## 4. Cor: filtro junto à imagem, luz natural

- O filtro vai **na própria imagem do vídeo** (`style={{filter: FILTRO_COR}}` no `<Video>`/`<OffthreadVideo>`),
  **igual em todos os clipes** do mesmo vídeo (base, recortes, imagens de apoio), para a luz não mudar de
  um corte para outro.
- Objetivo: **luz natural**, pele com cor real, nada de aspecto "filtro de Instagram".
- Ponto de partida (ajuste olhando um still):
  ```ts
  export const FILTRO_COR = 'contrast(1.06) brightness(1) saturate(0.94) sepia(0.05)';
  ```
  - `saturate` sempre **≤ 1** (vídeo de celular já vem saturado).
  - `sepia` 0,04–0,08 tira o azulado de luz fria/fluorescente; 0 se a cena já for quente.
  - `brightness` 0,97–1,04 só para corrigir cena escura ou estourada; não clareie a ponto de lavar o preto
    nem estourar janela/rosto.
  - `contrast` 1,03–1,08.
- iPhone em HDR (HLG/PQ): converta para SDR **antes** (tonemap `mobius`) e só depois aplique o filtro,
  senão a cor fica lavada.
- Confira sempre num still do meio do vídeo e em uma cena clara e uma escura:
  ```bash
  npx remotion still <Composicao> /tmp/s.jpg --frame=<f> --image-format=jpeg --scale=0.5
  ```

## 5. Checklist antes de mostrar ao usuário

Rode a skill `checar-entrega` no MP4 final: ela mede os itens 1 e 3, acha quadro preto, imagem
congelada, silêncio, final parado e texto em cima do rosto, e gera a folha de quadros para olhar.
Não mostre ao usuário com FALHA; AVISO, confira na folha.

1. Formato certo (`ffprobe`: 1080x1920 ou 1920x1080, 30 fps).
2. Fala: sentido conferido na transcrição, sem corte no meio de palavra, sem clique nas emendas.
3. Áudio do arquivo final: ≈ -15,5 LUFS, pico < -1,5 dBTP, voz sempre acima da trilha.
4. Cor: mesmo filtro em todos os clipes, pele natural, sem estouro e sem preto lavado.
5. Nunca sobrescreva um MP4 já entregue: versões novas vão como `-v2`, `-v3`…
6. Render final só quando o usuário pedir; depois, `open -R <arquivo>`.
