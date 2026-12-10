// Legendas dos trechos com voz distante (Vitor sentado no treinamento). O texto é o do
// roteiro (revisado, palavras dele); o tempo de cada linha vem das palavras do Whisper,
// alinhadas pela posição relativa. Grava src/legendas.json: { id: [{ s, texto }] } (s = segundo original).
// Uso (de sb plast/edicao): node scripts/gerar-legendas.mjs
import fs from "node:fs";

const IDS = ["g2", "s3a", "s3b"];
const MAX = 44; // caracteres por linha

const cortes = JSON.parse(fs.readFileSync("src/cortes.json", "utf8"));
const whisper = JSON.parse(fs.readFileSync("../transcricao/treinamento/legendas.json", "utf8"));
const saida = {};
for (const id of IDS) {
  const bl = cortes.find((b) => b.id === id);
  const W = whisper.filter((c) => c.startMs / 1000 >= bl.a - 0.05 && c.startMs / 1000 < bl.b);
  const C = bl.texto.split(/\s+/);
  const linhas = [];
  let atual = [];
  let ini = 0;
  C.forEach((p, i) => {
    const nova = [...atual, p].join(" ");
    if (atual.length && (nova.length > MAX || /[.?!]$/.test(atual[atual.length - 1]))) {
      linhas.push({ i: ini, texto: atual.join(" ") });
      atual = [p];
      ini = i;
    } else atual.push(p);
  });
  if (atual.length) linhas.push({ i: ini, texto: atual.join(" ") });
  saida[id] = linhas.map((l) => {
    const w = W[Math.min(W.length - 1, Math.round((l.i * W.length) / C.length))];
    return { s: Math.max(bl.a, +(w.startMs / 1000).toFixed(2)), texto: l.texto };
  });
  console.log(id, saida[id]);
}
fs.writeFileSync("src/legendas.json", JSON.stringify(saida, null, 1));
