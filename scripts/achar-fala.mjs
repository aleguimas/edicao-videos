// Acha falas na transcrição palavra a palavra (legendas.json do transcrever-longo) e imprime
// o instante (s do original) de cada palavra do trecho encontrado.
// Uso: node scripts/achar-fala.mjs <legendas.json> "<frase>" [a partir de s] ["<frase 2>" [s] ...]
// A busca ignora acentos, caixa e pontuação; mostra a 1ª ocorrência depois do instante dado.
import { readFileSync } from "node:fs";

const [arquivo, ...args] = process.argv.slice(2);
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9%]/g, "");
const palavras = JSON.parse(readFileSync(arquivo, "utf8"))
  .map((c) => ({ s: c.startMs / 1000, txt: c.text.trim(), n: norm(c.text) }))
  .filter((p) => p.n);

for (let k = 0; k < args.length; k++) {
  const frase = args[k];
  let desde = 0;
  if (args[k + 1] !== undefined && /^\d+(\.\d+)?$/.test(args[k + 1])) desde = Number(args[++k]);
  const alvo = frase.split(/\s+/).map(norm).filter(Boolean);
  let achou = false;
  for (let i = 0; i < palavras.length && !achou; i++) {
    if (palavras[i].s < desde) continue;
    if (alvo.every((a, j) => palavras[i + j] && palavras[i + j].n.startsWith(a))) {
      achou = true;
      const trecho = palavras.slice(i, i + alvo.length).map((p) => `${p.txt}@${p.s.toFixed(2)}`).join(" ");
      console.log(`${frase} → ${trecho}`);
    }
  }
  if (!achou) console.log(`${frase} → (não achei depois de ${desde} s)`);
}
