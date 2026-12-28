---
name: limpar-tomadas
description: Limpa uma gravação bruta antes de montar o vídeo — acha falas de bastidor ("de novo", "gravando", "não ficou legal"), tomadas regravadas (fica a última), frases largadas no meio ("enquanto..."), gaguejos, "ééé/hã" e pausas longas na transcrição palavra a palavra, propõe cada corte com contexto para APROVAR e só então entrega os trechos que ficam (formato do preparar-corte.py), a legenda reajustada, o texto final para conferir o sentido e uma prévia leve. Use quando pedirem para limpar o bruto, tirar os erros, os "de novo", as repetições, os tropeços, ficar com a melhor tomada, ou antes de montar qualquer vídeo gravado com roteiro e várias tomadas (VSL, criativos, aulas, conteúdo Simplí, depoimento).
---

# Limpar tomadas

Etapa que vem **depois da transcrição e antes da montagem**. Vale junto com `padrao-edicao-video`
(voz e sentido preservados) e com a skill do tipo de vídeo. Adaptada do `cut-mistakes` do Herk Edit
Kit e da ideia de "melhor tomada com aprovação" do Ghost Editor (ver `NOTICE`).

**A máquina propõe, a pessoa decide.** Repetição enfática ("não, não", "muito, muito") parece gaguejo
para o script; "vamos lá" pode ser fala de verdade. Nunca aplique sem revisar.

## 1. Transcrever

Palavra a palavra, com o que já usamos: `scripts/transcrever-longo.mts` (vídeo longo) ou
`.claude/skills/corte-guimas/scripts/transcrever-curtos.mts`. Sai `legendas.json`
(`[{text, startMs, endMs}]`).

## 2. Achar os tropeços

```bash
node .claude/skills/limpar-tomadas/scripts/achar-tropecos.mjs <legendas.json> [--saida pasta] [--desde s] [--ate s] [--pausa 0.8]
```

Gera na pasta:
- `tropecos.md`: a proposta para ler, com `CORTAR` ou `REVISAR`, o que sai, o que fica e o contexto;
- `tropecos.json`: o mesmo em dados;
- `aprovados-rascunho.json`: todos os `CORTAR` juntos, como ponto de partida.

| Tipo | O que é | Padrão |
|---|---|---|
| `deixa` | fala de bastidor curta ("De novo.", "Gravando, gravando.", "O final não ficou legal") | cortar; no meio de frase longa, revisar |
| `tomada` | a mesma frase dita de novo depois (semelhança, ou a antiga contida na nova): sai a antiga | cortar |
| `frase-largada` | terminou em "..." ou recomeçou igual | cortar; se não foi refeita, revisar |
| `frase-solta` | frase que só existe numa tomada que vai sair: ficaria fora de ordem | revisar |
| `gaguejo` | palavra repetida colada | cortar; ênfase ("não", "muito", "nunca"…), revisar |
| `hesitacao` | "ééé", "hã", "hum", "ah"; "é" arrastado | cortar; "é" pode ser o verbo, revisar |
| `pausa` | silêncio > 0,8 s no meio da fala | encurta para 0,30 s |

## 3. Revisar (obrigatório)

1. Leia o `tropecos.md` inteiro. Decida cada `REVISAR` olhando o contexto; desconfie dos `CORTAR` de
   confiança baixa ou média.
2. Fala de bastidor no começo ou no fim do bruto ("a gente vai gravar o vídeo…", "vídeo de venda,
   certo?") quase nunca vem marcada: corte à mão pelo tempo.
3. Mostre ao usuário um resumo curto: quanto sai, as decisões duvidosas e as frases soltas. Pergunte só
   o que mudar o sentido.
4. Escreva `aprovados.json` (copie o rascunho e edite):
   ```json
   { "cortes": [ { "de": 41.38, "ate": 46.62, "motivo": "t015 tomada" } ] }
   ```
   `de`/`ate` em segundos do bruto. Para cortar um trecho inteiro à mão, basta mais uma linha.

## 4. Aplicar

```bash
node .claude/skills/limpar-tomadas/scripts/aplicar-cortes.mjs <legendas.json> --cortes aprovados.json \
  --video <bruto.mp4> --previa <pasta>/previa.mp4 [--saida pasta] [--desde s] [--ate s]
```

- Nunca corta no meio de palavra (palavra mais da metade dentro do corte sai inteira; senão o corte
  recua) e alinha tudo ao quadro de 30 fps.
- Gera `trechos.json` (com `zoom` alternando 1.0/1.22 para emenda sem pulo), `trechos.txt` (linhas
  prontas para `CORTES[...]` do `preparar-corte.py`), `legendas-limpas.json` (no tempo do vídeo
  limpo, para legenda e palavras-chave), `texto-limpo.md` e `decisoes.md`.
- `--previa`: mp4 de 540 px, sem rampa de áudio, só para assistir. A montagem final continua no
  Remotion e no `preparar-corte.py`, com ganho por trecho e rampa de 2–3 quadros nas emendas.

## 5. Conferir antes de montar

- **Leia o `texto-limpo.md` de ponta a ponta**: cada frase tem que dizer o que a pessoa quis dizer,
  sem "não", ressalva ou número perdido, e em ordem que faça sentido.
- Assista à prévia nas emendas e procure respiração cortada, palavra comida ou corte seco no meio de
  um gesto.
- Se um corte comer o fim de uma palavra, abra o corte em 0,05–0,10 s no `aprovados.json` e aplique de
  novo (é rápido).
- Emendas da mesma câmera: alterne aberto/fechado (`zoom` do `trechos.json`), ver a regra
  cortes-sem-pulo.

## Limites conhecidos

- Depende da transcrição: se o Whisper juntar ou trocar palavras, a proposta erra junto. Na dúvida,
  ouça o trecho.
- Tomada refeita com palavras bem diferentes pode não ser reconhecida: o `texto-limpo.md` mostra a
  ideia duplicada.
- Não escolhe a tomada "melhor" pelo jeito de falar: fica sempre a **última**. Se uma anterior estava
  melhor, troque à mão no `aprovados.json`.
