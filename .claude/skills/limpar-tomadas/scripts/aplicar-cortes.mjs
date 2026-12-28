#!/usr/bin/env node
// Limpar tomadas · etapa 2: aplica os cortes APROVADOS e entrega os trechos que ficam.
// Não corta no meio de palavra, alinha ao quadro (30 fps) e reajusta a legenda.
//
// Saída (pasta da transcrição ou --saida):
//   trechos.json          [{de, ate, noCorteDe, noCorteAte, frames, zoom, texto}] (zoom alterna 1.0/1.22, ver cortes-sem-pulo)
//   trechos.txt           os mesmos trechos no formato de CORTES[...] do preparar-corte.py
//   legendas-limpas.json  legenda palavra a palavra no tempo do vídeo limpo ([{text, startMs, endMs}])
//   texto-limpo.md        o que sobrou, frase a frase: LEIA para conferir que o sentido não mudou
//   decisoes.md           o que saiu e por quê
//   (--previa saida.mp4)  prévia leve 540 px para assistir antes de montar (ffmpeg do Remotion, sem rampa)
//
// Uso: node aplicar-cortes.mjs <legendas.json> --cortes aprovados.json [--video bruto.mp4]
//        [--previa previa.mp4] [--saida pasta] [--fps 30] [--desde s] [--ate s]
//
// Adaptado de apply-cuts.mjs do Herk Edit Kit (MIT, (c) 2026 Nate Herk), ver ../NOTICE.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const falha = (m) => { console.error(m); process.exit(1); };
const args = process.argv.slice(2);
if (!args.length || args.includes("--help")) {
  console.log("Uso: node aplicar-cortes.mjs <legendas.json> --cortes aprovados.json [--video bruto.mp4] [--previa previa.mp4] [--saida pasta] [--fps 30] [--desde s] [--ate s]");
  process.exit(args.length ? 0 : 1);
}
const o = { fps: 30, desde: null, ate: null };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--cortes") o.cortes = args[++i];
  else if (a === "--video") o.video = args[++i];
  else if (a === "--previa") o.previa = args[++i];
  else if (a === "--saida") o.saida = args[++i];
  else if (a === "--fps") o.fps = Number(args[++i]);
  else if (a === "--desde") o.desde = Number(args[++i]);
  else if (a === "--ate") o.ate = Number(args[++i]);
  else if (a.startsWith("--")) falha(`opção desconhecida: ${a}`);
  else o.legendas = a;
}
if (!o.legendas || !o.cortes) falha("informe a legendas.json e --cortes aprovados.json");
if (o.previa && !o.video) falha("--previa precisa do --video");

const caminho = resolve(o.legendas);
const bruto = JSON.parse(readFileSync(caminho, "utf8"));
const lista = Array.isArray(bruto) ? bruto : bruto.words;
const doc = JSON.parse(readFileSync(resolve(o.cortes), "utf8"));
const aprovados = doc.cortes ?? doc;
if (!Array.isArray(aprovados)) falha("aprovados.json precisa de { cortes: [{de, ate, motivo}] }");
for (const c of aprovados) {
  if (!Number.isFinite(c.de) || !Number.isFinite(c.ate) || c.ate <= c.de) falha(`corte inválido: ${JSON.stringify(c)}`);
}

const palavras = lista
  .map((w) => ({
    text: String(w.text ?? ""),
    start: w.startMs !== undefined ? w.startMs / 1000 : Number(w.start),
    end: w.endMs !== undefined ? w.endMs / 1000 : Number(w.end),
  }))
  .filter((w) => Number.isFinite(w.start) && Number.isFinite(w.end));
if (!palavras.length) falha("transcrição sem palavras com tempo");

// janela de trabalho: --desde/--ate, ou do começo da 1ª palavra ao fim da última
let duracao = null;
if (o.video) {
  if (!existsSync(resolve(o.video))) falha(`vídeo não encontrado: ${o.video}`);
  const p = spawnSync("npx", ["remotion", "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", resolve(o.video)], { encoding: "utf8" });
  duracao = Number(p.stdout.trim());
}
const ini = o.desde ?? Math.max(0, palavras[0].start - 0.3);
const fim = o.ate ?? Math.min(duracao ?? Infinity, palavras.at(-1).end + 0.5);
const dentro = palavras.filter((w) => w.start >= ini && w.end <= fim);

// 1) nunca no meio de palavra: palavra coberta em mais da metade sai inteira; senão o corte recua
const ajustados = aprovados.map((c) => {
  let de = Math.max(c.de, ini), ate = Math.min(c.ate, fim);
  for (const w of dentro) {
    if (w.end <= de || w.start >= ate) continue;
    const cobre = (Math.min(w.end, ate) - Math.max(w.start, de)) / Math.max(0.01, w.end - w.start);
    if (w.start < de) de = cobre > 0.5 ? w.start : w.end;
    if (w.end > ate) ate = cobre > 0.5 ? w.end : w.start;
  }
  return { de, ate, motivo: c.motivo ?? "aprovado" };
}).filter((c) => c.ate - c.de > 0.02);

// 2) junta sobreposições
ajustados.sort((a, b) => a.de - b.de);
const cortes = [];
for (const c of ajustados) {
  const u = cortes.at(-1);
  if (u && c.de <= u.ate + 0.05) { u.ate = Math.max(u.ate, c.ate); u.motivos.push(c.motivo); }
  else cortes.push({ de: c.de, ate: c.ate, motivos: [c.motivo] });
}

// 3) o que fica, alinhado ao quadro; sobras sem palavra e menores que 0,25 s viram corte
const q = (s) => Math.round(s * o.fps) / o.fps;
let fica = [];
let cursor = ini;
for (const c of cortes) {
  if (c.de > cursor) fica.push({ de: cursor, ate: c.de });
  cursor = Math.max(cursor, c.ate);
}
if (cursor < fim) fica.push({ de: cursor, ate: fim });
// cada palavra pertence ao trecho onde está o MEIO dela (o Whisper às vezes dá 20 ms a uma palavra,
// e ela não pode "segurar" uma sobra). Sobra sem palavra sai também. Arredonda ao quadro só no fim.
const meio = (w) => (w.start + w.end) / 2;
const doTrecho = (t) => dentro.filter((w) => meio(w) > t.de && meio(w) < t.ate);
fica = fica
  .filter((t) => doTrecho(t).length) // silêncio puro entre dois cortes não serve: o respiro fica preso às palavras
  .map((t) => ({ de: q(t.de), ate: q(t.ate), ws: doTrecho(t) }))
  .filter((t) => t.ate - t.de >= 1 / o.fps);
if (!fica.length) falha("os cortes removem tudo");

// 4) legenda no tempo novo + texto por trecho
let t = 0;
const legendas = [];
const trechos = fica.map((tr, k) => {
  const ws = tr.ws;
  for (const w of ws) {
    legendas.push({ text: w.text, startMs: Math.round((Math.max(w.start, tr.de) - tr.de + t) * 1000), endMs: Math.round((Math.min(w.end, tr.ate) - tr.de + t) * 1000) });
  }
  const frames = Math.round((tr.ate - tr.de) * o.fps);
  const r = {
    de: Number(tr.de.toFixed(3)), ate: Number(tr.ate.toFixed(3)),
    noCorteDe: Number(t.toFixed(3)), noCorteAte: Number((t + frames / o.fps).toFixed(3)),
    frames, zoom: k % 2 === 0 ? 1.0 : 1.22,
    texto: ws.map((w) => w.text).join("").trim(),
  };
  t += frames / o.fps;
  return r;
});

const hms = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s - h * 3600 - m * 60;
  return `${h}:${String(m).padStart(2, "0")}:${r.toFixed(2).padStart(5, "0")}`;
};
const pasta = o.saida ? resolve(o.saida) : dirname(caminho);
mkdirSync(pasta, { recursive: true });
writeFileSync(join(pasta, "trechos.json"), JSON.stringify({ fonte: caminho, video: o.video ? resolve(o.video) : null, fps: o.fps, duracao: Number(t.toFixed(3)), trechos }, null, 1));
writeFileSync(join(pasta, "trechos.txt"), trechos.map((r) => `        ("${hms(r.de)}", "${hms(r.ate)}"),  # ${r.texto.slice(0, 90)}`).join("\n") + "\n");
writeFileSync(join(pasta, "legendas-limpas.json"), JSON.stringify(legendas, null, 1));
writeFileSync(join(pasta, "texto-limpo.md"), [
  "# Texto que fica",
  "",
  `${trechos.length} trechos · ${hms(t)} (era ${hms(fim - ini)})`,
  "",
  "Leia inteiro: a ideia de cada frase tem que continuar a mesma, sem \"não\" ou número perdido.",
  "",
  ...trechos.map((r, k) => `${String(k + 1).padStart(2, "0")}. [${hms(r.noCorteDe)}] ${r.texto || "(sem fala)"}`),
].join("\n"));
const removido = fim - ini - t;
writeFileSync(join(pasta, "decisoes.md"), [
  "# Cortes aplicados",
  "",
  `Antes ${hms(fim - ini)} · depois ${hms(t)} · saiu ${removido.toFixed(1)} s em ${cortes.length} cortes`,
  "",
  ...cortes.map((c) => `- ${hms(c.de)} → ${hms(c.ate)} (${(c.ate - c.de).toFixed(2)} s): ${c.motivos.join("; ")}`),
].join("\n"));

const resumo = { trechos: trechos.length, antes: hms(fim - ini), depois: hms(t), saiu: `${removido.toFixed(1)} s`, saida: pasta };

// 5) prévia leve para assistir: cada trecho entra como uma entrada com -ss/-t (o ffmpeg do
// Remotion não tem setpts/afade/fps), igual ao preparar-corte.py
if (o.previa) {
  const entradas = trechos.flatMap((r) => ["-ss", String(r.de), "-t", (r.ate - r.de).toFixed(3), "-i", resolve(o.video)]);
  const filtro = trechos.map((_, k) => `[${k}:v:0]scale=540:-2[v${k}];[${k}:a:0]aresample=48000[a${k}];`).join("") +
    trechos.map((_, k) => `[v${k}][a${k}]`).join("") + `concat=n=${trechos.length}:v=1:a=1[v][a]`;
  const scr = join(pasta, "previa-filtro.txt");
  writeFileSync(scr, filtro);
  const saidaPrevia = resolve(o.previa);
  const ff = spawnSync("npx", ["remotion", "ffmpeg", "-hide_banner", "-v", "error", "-y", ...entradas,
    "-/filter_complex", scr, "-map", "[v]", "-map", "[a]", "-r", String(o.fps),
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "28", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", saidaPrevia],
  { stdio: ["ignore", "inherit", "inherit"] });
  if (ff.status !== 0) falha(`a prévia falhou (ffmpeg ${ff.status})`);
  resumo.previa = saidaPrevia;
}
console.log(JSON.stringify(resumo, null, 1));
