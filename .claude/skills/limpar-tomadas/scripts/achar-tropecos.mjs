#!/usr/bin/env node
// Limpar tomadas · etapa 1: acha os tropeços na transcrição palavra a palavra e PROPÕE cortes.
// Não decide nada: cada proposta vem com contexto e recomendação para revisar antes de aplicar.
//
// Tipos:
//   deixa       fala de bastidor ("de novo", "gravando", "não ficou legal", "corta")
//   tomada      a mesma fala gravada de novo: corta a tomada anterior, fica a última
//   frase-largada  começou, largou no meio ("enquanto...") e recomeçou
//   frase-solta  só existe numa tomada que vai sair: entraria fora de ordem (revisar)
//   gaguejo     palavra repetida colada ("o o", "que que")
//   hesitacao   "ééé", "hã", "hum", "ah" soltos
//   pausa       silêncio longo no meio da fala: encurta para ~0,3 s
//
// Entrada: legendas.json do transcrever-longo/curtos ([{text, startMs, endMs}]) ou {words:[{text,start,end}]}.
// Saída (na pasta da transcrição ou --saida <pasta>):
//   tropecos.json         propostas estruturadas
//   tropecos.md           proposta legível para revisar com o usuário
//   aprovados-rascunho.json  todos os "cortar" juntos, para editar e passar ao aplicar-cortes
//
// Uso: node achar-tropecos.mjs <legendas.json> [--saida pasta] [--pausa 0.8] [--desde s] [--ate s]
//
// Adaptado de find-cut-candidates.mjs do Herk Edit Kit (MIT, (c) 2026 Nate Herk), ver ../NOTICE.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const args = process.argv.slice(2);
if (!args.length || args.includes("--help")) {
  console.log("Uso: node achar-tropecos.mjs <legendas.json> [--saida pasta] [--pausa 0.8] [--desde s] [--ate s]");
  process.exit(args.length ? 0 : 1);
}
let entrada = null, saidaDir = null, pausaMin = 0.8, desde = 0, ate = Infinity;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--saida") saidaDir = args[++i];
  else if (args[i] === "--pausa") pausaMin = Number(args[++i]);
  else if (args[i] === "--desde") desde = Number(args[++i]);
  else if (args[i] === "--ate") ate = Number(args[++i]);
  else entrada = args[i];
}
const caminho = resolve(entrada);
const bruto = JSON.parse(readFileSync(caminho, "utf8"));
const lista = Array.isArray(bruto) ? bruto : bruto.words;
if (!Array.isArray(lista)) throw new Error("transcrição sem lista de palavras");

const norm = (s) => (s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9%]/g, "");
const todas = lista
  .map((w) => ({
    text: String(w.text ?? "").trim(),
    start: w.startMs !== undefined ? w.startMs / 1000 : Number(w.start),
    end: w.endMs !== undefined ? w.endMs / 1000 : Number(w.end),
  }))
  .filter((w) => Number.isFinite(w.start) && Number.isFinite(w.end) && w.start >= desde && w.start < ate);

// "..." do Whisper vira marca de frase largada na palavra anterior
const palavras = [];
for (const w of todas) {
  const n = norm(w.text);
  if (!n) {
    if (/\.\.\.|…/.test(w.text) && palavras.length) palavras.at(-1).largou = true;
    continue;
  }
  palavras.push({ ...w, n, largou: /\.\.\.|…/.test(w.text) });
}
if (!palavras.length) throw new Error("nenhuma palavra com tempo no intervalo");
palavras.forEach((p, i) => (p.i = i));

const juntar = (ws) => ws.map((w) => w.text).join(" ").replace(/\s+([,.!?;:])/g, "$1");
const hms = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s - h * 3600 - m * 60;
  return `${h}:${String(m).padStart(2, "0")}:${r.toFixed(2).padStart(5, "0")}`;
};
const ctx = (i, a = 6, d = 6) => juntar(palavras.slice(Math.max(0, i - a), i + d));
const r3 = (x) => Number(x.toFixed(3));

const propostas = [];
const nova = (p) => propostas.push({ id: "", ...p, corte: { de: r3(p.corte.de), ate: r3(p.corte.ate) } });

// ---------- frases (segmentos) ----------
const frases = [];
let ini = 0;
for (let i = 1; i <= palavras.length; i++) {
  const ant = palavras[i - 1], cur = palavras[i];
  // frase = uma oração: termina em . ! ?, em "...", numa pausa > 0,85 s ou passados 16 s
  const fim = !cur ||
    cur.start - ant.end > 0.85 ||
    ant.largou ||
    /[.!?]$/.test(ant.text) ||
    cur.end - palavras[ini].start >= 16;
  if (fim) {
    const ws = palavras.slice(ini, i);
    frases.push({ n: frases.length + 1, wi: ini, wf: i - 1, de: ws[0].start, ate: ws.at(-1).end, texto: juntar(ws), largou: ws.at(-1).largou, ws });
    ini = i;
  }
}

// ---------- 1) deixas de bastidor ----------
const DEIXAS = [
  "de novo", "mais uma vez", "vou de novo", "vamos de novo", "vamos la", "gravando", "valendo", "corta",
  "nao ficou legal", "nao ficou bom", "ficou ruim", "errei", "deixa eu", "vou repetir", "repete", "repetindo",
  "do comeco", "volta", "pera", "peraí", "calma", "ok gravando", "tá gravando", "ta gravando",
].map((d) => d.split(/\s+/).map(norm).join(" "));
const temDeixa = (f) => {
  const t = " " + f.ws.map((w) => w.n).join(" ") + " ";
  return DEIXAS.filter((d) => t.includes(" " + d + " "));
};
const ehDeixa = new Set();
for (const f of frases) {
  const achou = temDeixa(f);
  if (!achou.length) continue;
  const dur = f.ate - f.de;
  const curta = f.ws.length <= 7 || dur < 3;
  if (curta) {
    ehDeixa.add(f.n);
    nova({ tipo: "deixa", confianca: "alta", recomenda: "cortar", corte: { de: f.de, ate: f.ate }, remove: f.texto, nota: `fala de bastidor: "${achou.join('", "')}"` });
  } else {
    // deixa no meio de frase longa: só a deixa, para revisar (pode ser fala real: "vamos lá")
    const t = f.ws;
    for (const d of achou) {
      const dn = d.split(" ");
      for (let k = 0; k + dn.length <= t.length; k++) {
        if (dn.every((x, j) => t[k + j].n === x)) {
          nova({ tipo: "deixa", confianca: "baixa", recomenda: "revisar", corte: { de: t[k].start, ate: t[k + dn.length - 1].end }, remove: juntar(t.slice(k, k + dn.length)), contexto: ctx(t[k].i), nota: `"${d}" no meio da frase ${f.n}: confira se é bastidor` });
        }
      }
    }
  }
}

// ---------- 2) tomadas repetidas e frases largadas (fica a ÚLTIMA tomada) ----------
const PARADAS = new Set(("a o as os um uma uns umas e de da do das dos em na no nas nos que se por para pra pro com como mas " +
  "eu tu ele ela nos voce voces eles elas me te lhe isso esse essa este esta aqui ai la ja tem ter ta to sao foi vai vou " +
  "muito mais bem entao assim tipo ne ok e ou ao aos sua seu suas seus nosso nossa meu minha").split(" "));
const assinatura = (f) => f.ws.map((w) => w.n).filter((t) => t.length > 2 && !PARADAS.has(t)).slice(0, 18);
const jaccard = (a, b) => {
  const A = new Set(a), B = new Set(b);
  let c = 0;
  for (const x of A) if (B.has(x)) c++;
  return c / Math.max(1, new Set([...A, ...B]).size);
};
// a tomada anterior é um PREFIXO da nova? (frase largada que recomeça igual)
const prefixo = (a, b) => {
  const x = a.ws.map((w) => w.n), y = b.ws.map((w) => w.n);
  let k = 0;
  while (k < x.length && k < y.length && x[k] === y[k]) k++;
  return k;
};
const sig = frases.map(assinatura);
const textoN = frases.map((f) => f.ws.map((w) => w.n).join(" "));
// quanto da frase antiga está dentro da nova (pega "Chega bem pertinho aqui" dentro de uma frase maior)
const contida = (a, b) => {
  const B = new Set(b);
  return a.length ? a.filter((x) => B.has(x)).length / a.length : 0;
};
const repetida = new Map(); // índice da frase -> proposta
for (let i = 0; i < frases.length; i++) {
  if (ehDeixa.has(frases[i].n)) continue;
  let melhor = null;
  for (let j = i + 1; j < frases.length; j++) {
    if (frases[j].de - frases[i].ate > 120) break;
    if (ehDeixa.has(frases[j].n)) continue;
    // uma frase largada nunca é "a que fica": ela mesma vai sair depois
    if (frases[j].largou && !frases[i].largou) continue;
    const s = jaccard(sig[i], sig[j]);
    const c = contida(sig[i], sig[j]);
    const pre = prefixo(frases[i], frases[j]);
    const curta = sig[i].length <= 1;
    const igual = textoN[i] === textoN[j];
    const ok = (frases[i].largou && pre >= Math.min(2, frases[i].ws.length)) || (curta
      ? igual && frases[j].de - frases[i].ate < 60 // "Perfeito." solto: só se repetir igual e perto
      : s >= 0.34 || (c >= 0.75 && sig[i].length >= 2) || pre >= 3);
    if (ok) { melhor = { j, s, c, pre }; break; }
  }
  if (!melhor) {
    if (frases[i].largou) {
      const f = frases[i];
      nova({ tipo: "frase-largada", confianca: "baixa", recomenda: "revisar", corte: { de: f.de, ate: frases[i + 1] ? frases[i + 1].de : f.ate }, remove: f.texto, contexto: ctx(f.wi), nota: "terminou no meio (...) e não foi refeita igual: veja se a ideia completa aparece em outra frase" });
    }
    continue;
  }
  const a = frases[i], b = frases[melhor.j];
  const largada = a.largou || (melhor.pre >= 2 && melhor.pre >= a.ws.length - 1 && a.ws.length < b.ws.length);
  const seguinte = frases[i + 1];
  // corta SÓ esta frase (até a próxima): o que não se repetir depois continua no vídeo
  const p = {
    tipo: largada ? "frase-largada" : "tomada",
    confianca: melhor.s >= 0.45 || melhor.pre >= 4 || melhor.c >= 0.9 ? "alta" : "media",
    recomenda: "cortar",
    semelhanca: r3(Math.max(melhor.s, melhor.c)),
    corte: { de: a.de, ate: seguinte ? seguinte.de : a.ate },
    remove: a.texto,
    fica: b.texto,
    nota: `frase ${a.n} ~ frase ${b.n} (${hms(b.de)}; semelhança ${melhor.s.toFixed(2)}, contida ${melhor.c.toFixed(2)}${melhor.pre ? `, mesmas ${melhor.pre} primeiras palavras` : ""}${a.largou ? ", terminou em ..." : ""})`,
  };
  nova(p);
  repetida.set(i, p);
}
// frase que só existe numa tomada descartada: fica sozinha, fora de ordem. Revisar.
for (let i = 1; i < frases.length - 1; i++) {
  if (repetida.has(i) || ehDeixa.has(frases[i].n)) continue;
  const antes = repetida.has(i - 1) || ehDeixa.has(frases[i - 1].n);
  const depois = repetida.has(i + 1) || ehDeixa.has(frases[i + 1].n);
  if (!antes || !depois) continue;
  const f = frases[i];
  nova({ tipo: "frase-solta", confianca: "baixa", recomenda: "revisar", corte: { de: f.de, ate: frases[i + 1].de }, remove: f.texto, contexto: ctx(f.wi), nota: "só aparece numa tomada que vai sair: se ficar, entra fora de ordem. Mantenha só se fizer falta" });
}

// ---------- 3) gaguejo ----------
// repetição enfática é comum em português: "não, não", "muito, muito", "nunca, nunca"
const ENFASE = new Set("nao sim muito nunca nada bem mais isso vai ja sempre tudo cada olha ta tá agora gente".split(" ").map(norm));
for (let i = 1; i < palavras.length; i++) {
  const a = palavras[i - 1], b = palavras[i];
  if (a.n !== b.n || b.start - a.end >= 0.5) continue;
  const enfase = ENFASE.has(a.n) || /[,!]$/.test(a.text);
  nova({ tipo: "gaguejo", confianca: enfase ? "baixa" : "alta", recomenda: enfase ? "revisar" : "cortar", corte: { de: a.start, ate: b.start }, remove: a.text, fica: b.text, contexto: ctx(i), nota: enfase ? `"${a.n}" repetido: pode ser ênfase, não corte "não"` : `"${a.n}" repetido` });
}

// ---------- 4) hesitação ----------
const HESITA = /^(e{2,}h*|eh+|a{2,}h*|ah+|ha+|han+|hum+|hm+|uhm*|um{2,}|aham?)$/;
for (let i = 0; i < palavras.length; i++) {
  const w = palavras[i], prox = palavras[i + 1];
  const longoE = (w.n === "e" || w.n === "eh") && w.end - w.start > 0.6 && (!prox || prox.start - w.end > 0.25);
  if (!HESITA.test(w.n) && !longoE) continue;
  nova({ tipo: "hesitacao", confianca: longoE ? "baixa" : "media", recomenda: longoE ? "revisar" : "cortar", corte: { de: w.start, ate: prox ? Math.min(prox.start, w.end + 0.15) : w.end }, remove: w.text, contexto: ctx(i), nota: longoE ? `"é" arrastado (${(w.end - w.start).toFixed(1)} s): pode ser o verbo` : "hesitação" });
}

// ---------- 5) pausas longas no meio da fala ----------
for (let i = 1; i < palavras.length; i++) {
  const a = palavras[i - 1], b = palavras[i];
  const gap = b.start - a.end;
  if (gap < pausaMin) continue;
  nova({ tipo: "pausa", confianca: "alta", recomenda: "cortar", corte: { de: a.end + 0.15, ate: b.start - 0.15 }, remove: `(${gap.toFixed(2)} s de silêncio)`, contexto: ctx(i, 4, 4), nota: `encurta para 0,30 s` });
}

// ---------- saída ----------
propostas.sort((a, b) => a.corte.de - b.corte.de);
propostas.forEach((p, k) => (p.id = `t${String(k + 1).padStart(3, "0")}`));
const contagem = propostas.reduce((m, p) => ((m[p.tipo] = (m[p.tipo] || 0) + 1), m), {});
const cortar = propostas.filter((p) => p.recomenda === "cortar");
// junta sobreposições para somar o tempo certo
const juntos = [];
for (const c of [...cortar].sort((a, b) => a.corte.de - b.corte.de)) {
  const u = juntos.at(-1);
  if (u && c.corte.de <= u.ate) { u.ate = Math.max(u.ate, c.corte.ate); u.motivo.push(c.id); }
  else juntos.push({ de: c.corte.de, ate: c.corte.ate, motivo: [c.id] });
}
const total = palavras.at(-1).end - palavras[0].start;
const removido = juntos.reduce((s, c) => s + c.ate - c.de, 0);

const pasta = saidaDir ? resolve(saidaDir) : dirname(caminho);
mkdirSync(pasta, { recursive: true });
writeFileSync(join(pasta, "tropecos.json"), JSON.stringify({ fonte: caminho, palavras: palavras.length, frases: frases.length, contagem, propostas }, null, 1));
writeFileSync(join(pasta, "aprovados-rascunho.json"), JSON.stringify({
  fonte: caminho,
  cortes: cortar.map((p) => ({ de: p.corte.de, ate: p.corte.ate, motivo: `${p.id} ${p.tipo}: ${p.remove.slice(0, 80)}` })),
}, null, 1));

const tipos = ["deixa", "tomada", "frase-largada", "frase-solta", "gaguejo", "hesitacao", "pausa"];
const bloco = (p) => [
  `### ${p.id} · ${p.tipo} · ${p.recomenda.toUpperCase()} (${p.confianca})`,
  `${hms(p.corte.de)} → ${hms(p.corte.ate)} (${(p.corte.ate - p.corte.de).toFixed(2)} s) · ${p.nota}`,
  "",
  `- sai: ${p.remove}`,
  p.fica ? `- fica: ${p.fica}` : null,
  p.contexto ? `- contexto: …${p.contexto}…` : null,
  "",
].filter((l) => l !== null).join("\n");
const semPausa = propostas.filter((p) => p.tipo !== "pausa");
const pausas = propostas.filter((p) => p.tipo === "pausa");
writeFileSync(join(pasta, "tropecos.md"), [
  "# Tropeços encontrados",
  "",
  `${palavras.length} palavras · ${frases.length} frases · ${hms(total)} de fala`,
  `Encontrei: ${tipos.filter((t) => contagem[t]).map((t) => `${contagem[t]} ${t}`).join(", ")}`,
  `Se aceitar só os "CORTAR": sai ${removido.toFixed(1)} s (${((removido / total) * 100).toFixed(0)}%), fica ≈ ${hms(total - removido)}. **Revise antes de aplicar.**`,
  "",
  "Lembrete: nunca corte um \"não\", uma ressalva ou um número que muda o sentido. Na dúvida, mantenha.",
  "",
  ...semPausa.map(bloco),
  pausas.length ? `## Pausas longas (${pausas.length})\n\n` + pausas.map((p) => `- ${p.id} ${hms(p.corte.de)} · ${p.remove} · …${p.contexto}…`).join("\n") : "",
].join("\n"));

console.log(JSON.stringify({ palavras: palavras.length, frases: frases.length, contagem, cortarSegundos: r3(removido), falaTotal: hms(total), fica: hms(total - removido), saida: pasta }, null, 1));
