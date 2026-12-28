---
name: checar-entrega
description: Checagem final do MP4 pronto antes de mostrar ou publicar — formato (1080x1920 ou 1920x1080, 30 fps, h264), volume (-15,5 LUFS, pico ≤ -1,5 dBTP), silêncio no meio, quadro preto, imagem congelada, começo e final parados, texto em cima do rosto, rosto e texto nas áreas que a interface do Instagram/TikTok cobre, texto pequeno demais — e uma folha de quadros com rosto, texto e áreas marcados. Use sempre ao terminar um render final, ao pedir "confere o vídeo", "está pronto para postar?", "checa antes de entregar", ou antes de agendar no Zernio.
---

# Checar entrega

Último passo de todo vídeo, junto do checklist da `padrao-edicao-video` (seção 5). Ideia tirada das
checagens automáticas do Ghost Editor e do Motionmaxxing, refeita para o nosso padrão e para o ffmpeg
do Remotion. **Medir não é aprovar**: depois dela ainda falta assistir inteiro.

## Rodar

```bash
node .claude/skills/checar-entrega/scripts/checar-entrega.mjs <video.mp4> [--saida pasta] [--formato 9:16|16:9] [--sem-visao]
```

- Saída padrão: `<video>.checagem/` com `relatorio.md`, `checagem.json`, `folha.jpg` e `visao.json`.
  Se não quiser essa pasta ao lado do vídeo final, passe `--saida` (ex.: a pasta temporária).
- Código de saída 1 se houver FALHA.
- Tempo: Reel de 1 min ≈ 15 s; vídeo de 15 min ≈ 1,5 min. `--sem-visao` pula rosto e texto (mais rápido).
- Precisa de macOS (Swift + Apple Vision) para a parte de visão; o resto usa só `npx remotion ffmpeg`.

## O que ela mede

| Regra | FALHA | AVISO |
|---|---|---|
| formato | resolução fora de 1080x1920 / 1920x1080 | fps ≠ 30, não h264/yuv420p, marcação de rotação, Reel > 90 s |
| volume | longe do alvo -15,5 LUFS por mais de 2; pico > -1,5 dBTP | 1 a 2 LU fora do alvo |
| silencio | — | silêncio total > 1,2 s no meio (fala morta, trilha que sumiu) |
| imagem | quadro preto (> 3 quadros) no meio | abre em preto; imagem repetida > 2,5 s; começo parado ≥ 0,5 s |
| final | — | termina com > 3 s de imagem parada |
| rosto | texto em cima do rosto | ≥ 60% do rosto na área da interface por ≥ 1 s (9:16) |
| texto | — | ≥ 60% do texto na área da interface por ≥ 1 s (9:16: 130 px no topo, 380 na base, 140 à direita entre 960 e 1540 px) |

INFO (não trava): duração, em quantos quadros há rosto, textos pequenos (< 1,8% da altura, ≈ 35 px em
1920), que são difíceis de ler no celular.

"Imagem parada" é **quadro repetido de verdade** (média de diferença ~0,001). Pessoa quieta falando
na câmera fixa não conta. Uma tela de leitura de propósito pode gerar AVISO: tudo bem, desde que
tenha sido intencional.

As áreas foram calibradas em 28/12/2026 com a interface real e os Reels aprovados (título em ~140 px,
legenda terminando em ~1584 px). Texto ou rosto que só passa pela área numa animação de entrada (< 1 s)
não conta.

## Ler o resultado

1. Abra a `folha.jpg` (Read): verde = rosto, amarelo = texto lido pelo Vision, vermelho = área da
   interface da rede. Até 40 quadros espalhados pelo vídeo, com o tempo de cada um.
2. FALHA: corrija e renderize uma versão nova (`-v2`…), nunca por cima da entregue.
3. AVISO: confira o tempo indicado na folha ou no vídeo e decida; diga ao usuário o que ficou e por quê.
4. A marca `@aleguimas` pequena no rodapé é de propósito e já fica de fora.
5. O Vision lê errado às vezes ("Qaleguimas", "CEEPS"): o texto vale como pista do lugar, não da
   grafia. Revisão de ortografia é lendo a legenda.

## Limites

- Não sabe se o texto é legenda ou cenário: um cartaz na parede em cima de alguém conta como texto
  sobre o rosto.
- Rosto de perfil, de longe ou de personagem 3D nem sempre é detectado.
- Não julga emenda, ritmo, cor ou gosto: isso é assistindo.
