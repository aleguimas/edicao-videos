// Gera palestra/src/corte/cortes-dados.ts a partir de palestra/cortes/cortes.json.
// Em cortes.json os momentos são escritos como "palavras@segundo" (ex.: "gestor de@2368"):
// o script acha essas palavras em transcricao/legendas.json a partir de (segundo - 2) e usa o
// início da primeira. Números puros ficam como estão (segundos do ORIGINAL).
// Uso (na raiz): node palestra/cortes/gerar-dados-cortes.mjs
import fs from "node:fs";

const RAIZ = new URL("..", import.meta.url).pathname;
const legendas = JSON.parse(fs.readFileSync(RAIZ + "transcricao/legendas.json", "utf8"));
const cortes = JSON.parse(fs.readFileSync(RAIZ + "cortes/cortes.json", "utf8"));

const norm = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9%]+/g, " ")
    .trim();
const palavras = legendas.map((c) => ({ t: c.startMs / 1000, w: norm(c.text) })).filter((p) => p.w);

const achar = (ref, ctx) => {
  if (typeof ref === "number") return ref;
  const [frase, aprox] = ref.split("@");
  const alvo = norm(frase).split(" ");
  const desde = Number(aprox) - 2;
  for (let i = 0; i < palavras.length; i++) {
    if (palavras[i].t < desde) continue;
    if (palavras[i].t > desde + 40) break;
    if (alvo.every((w, k) => palavras[i + k] && palavras[i + k].w === w)) return palavras[i].t;
  }
  throw new Error(`${ctx}: não achei "${frase}" perto de ${aprox}`);
};

const saida = cortes.map((c) => {
  const ctx = `corte ${c.id}`;
  const g = c.gancho;
  const dentro = (t, o) => {
    if (!c.trechos.some(([a, b]) => t >= a - 0.05 && t <= b + 0.05)) throw new Error(`${ctx}: ${o} (${t}) fora dos trechos`);
    return t;
  };
  return {
    ...c,
    gancho: {
      ...g,
      emTopo: dentro(achar(g.emTopo, ctx), "emTopo"),
      emRiscada: dentro(achar(g.emRiscada, ctx), "emRiscada"),
      emDestaque: dentro(achar(g.emDestaque, ctx), "emDestaque"),
      emFim: dentro(achar(g.emFim, ctx), "emFim"),
    },
    palavras: c.palavras.map(([l1, l2, em1, em2, t1, t2]) => ({
      l1,
      l2,
      em1: dentro(achar(em1, ctx), l1 || l2),
      em2: dentro(achar(em2, ctx), l2),
      t1: t1 ?? 120,
      t2: t2 ?? 150,
    })),
    punch: c.punch.map(([ref, k]) => [dentro(achar(ref, ctx), "punch " + ref), k]),
  };
});

const ts = `// GERADO por palestra/cortes/gerar-dados-cortes.mjs a partir de palestra/cortes/cortes.json: não edite aqui.
// Tempos em segundos do ORIGINAL (iguais aos de transcricao/legendas.json).
import type { DadosCorte } from "./tipos";

export const CORTES: DadosCorte[] = ${JSON.stringify(saida, null, 2)};
`;
fs.writeFileSync(RAIZ + "src/corte/cortes-dados.ts", ts);
for (const c of saida) {
  const dur = c.trechos.reduce((s, [a, b]) => s + b - a, 0);
  console.log(`corte ${c.id}: ${dur.toFixed(1)} s de fala, ${c.palavras.length} palavras-chave, ${c.punch.length} punch-ins`);
}
