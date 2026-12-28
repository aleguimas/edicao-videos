#!/usr/bin/env node
// Checar entrega: confere o vídeo FINAL (o mp4 que vai para a rede) antes de mostrar ao usuário.
// Mede o que dá para medir e gera uma folha de quadros para olhar; não aprova nada sozinho.
//
// Uso: node checar-entrega.mjs <video.mp4> [--saida pasta] [--sem-visao] [--formato 9:16|16:9]
// Saída na pasta (padrão: <video>.checagem/): relatorio.md, checagem.json, folha.jpg, visao.json
// Código de saída: 0 sem FALHA, 1 com FALHA (AVISO não trava).

import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync, rmSync, readdirSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
if (!args.length || args.includes("--help")) {
  console.log("Uso: node checar-entrega.mjs <video.mp4> [--saida pasta] [--sem-visao] [--formato 9:16|16:9]");
  process.exit(args.length ? 0 : 1);
}
const o = { visao: true };
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--saida") o.saida = args[++i];
  else if (args[i] === "--sem-visao") o.visao = false;
  else if (args[i] === "--formato") o.formato = args[++i];
  else o.video = resolve(args[i]);
}
const pasta = resolve(o.saida ?? o.video.replace(/\.\w+$/, "") + ".checagem");
mkdirSync(pasta, { recursive: true });

const rodar = (cmd, a, opts = {}) => spawnSync(cmd, a, { encoding: opts.binario ? "buffer" : "utf8", maxBuffer: 1 << 30, ...opts });
const ffmpeg = (...a) => rodar("npx", ["remotion", "ffmpeg", "-hide_banner", ...a]);
const ffprobe = (...a) => rodar("npx", ["remotion", "ffprobe", "-v", "error", ...a]);
const mmss = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(2).padStart(5, "0")}`;

const itens = []; // {regra, nivel: OK|AVISO|FALHA|INFO, texto}
const add = (regra, nivel, texto) => itens.push({ regra, nivel, texto });

// ---------- 1) formato ----------
const probe = JSON.parse(ffprobe("-show_streams", "-show_format", "-of", "json", o.video).stdout || "{}");
const v = (probe.streams ?? []).find((s) => s.codec_type === "video");
const au = (probe.streams ?? []).find((s) => s.codec_type === "audio");
if (!v) { console.error("arquivo sem vídeo"); process.exit(1); }
const dur = Number(probe.format?.duration ?? v.duration);
const [fn, fd] = String(v.avg_frame_rate ?? v.r_frame_rate).split("/").map(Number);
const fps = fd ? fn / fd : fn;
const rot = (v.side_data_list ?? []).find((d) => d.rotation !== undefined)?.rotation ?? 0;
const larg = Math.abs(rot) === 90 ? v.height : v.width, alt = Math.abs(rot) === 90 ? v.width : v.height;
const formato = o.formato ?? (alt > larg ? "9:16" : "16:9");
const esperado = formato === "9:16" ? [1080, 1920] : [1920, 1080];
if (larg === esperado[0] && alt === esperado[1]) add("formato", "OK", `${larg}x${alt} (${formato})`);
else add("formato", "FALHA", `${larg}x${alt}: o padrão para ${formato} é ${esperado.join("x")}`);
if (rot) add("formato", "AVISO", `marcação de rotação ${rot}° no arquivo: zere (-display_rotation 0) para não girar na rede`);
add("formato", Math.abs(fps - 30) < 0.05 ? "OK" : "AVISO", `${fps.toFixed(2)} fps${Math.abs(fps - 30) < 0.05 ? "" : " (padrão 30)"}`);
add("formato", v.codec_name === "h264" && v.pix_fmt === "yuv420p" ? "OK" : "AVISO", `${v.codec_name} ${v.pix_fmt}${v.codec_name === "h264" && v.pix_fmt === "yuv420p" ? "" : " (padrão h264 yuv420p)"}`);
if (!au) add("audio", "FALHA", "sem faixa de áudio");
else add("audio", au.codec_name === "aac" ? "OK" : "AVISO", `${au.codec_name} ${au.sample_rate} Hz, ${au.channels} canal(is)`);
add("duracao", "INFO", mmss(dur));
if (formato === "9:16" && dur > 90) add("duracao", "AVISO", `${mmss(dur)}: Reels acima de 90 s perdem alcance; Shorts aceita até 3 min`);

// ---------- 2) volume ----------
let volume = null;
if (au) {
  const log = ffmpeg("-i", o.video, "-vn", "-af", "loudnorm=print_format=json", "-f", "null", "-").stderr;
  const m = log.match(/\{[^{}]*"input_i"[^{}]*\}/);
  if (m) {
    const j = JSON.parse(m[0]);
    volume = { lufs: Number(j.input_i), pico: Number(j.input_tp) };
    const d = Math.abs(volume.lufs + 15.5);
    add("volume", d <= 1 ? "OK" : d <= 2 ? "AVISO" : "FALHA", `${volume.lufs.toFixed(1)} LUFS (alvo -15,5)`);
    add("volume", volume.pico <= -1.5 ? "OK" : "FALHA", `pico ${volume.pico.toFixed(1)} dBTP (máximo -1,5)`);
  }
  // silêncio no meio (fala morta); o começo e o último 1 s não contam
  const sil = ffmpeg("-i", o.video, "-vn", "-af", "silencedetect=noise=-45dB:d=1.2", "-f", "null", "-").stderr;
  const ini = [...sil.matchAll(/silence_start: ([\d.]+)/g)].map((x) => Number(x[1]));
  const fim = [...sil.matchAll(/silence_end: ([\d.]+)/g)].map((x) => Number(x[1]));
  const buracos = ini.map((s, k) => [s, fim[k] ?? dur]).filter(([s, e]) => s > 0.3 && e < dur - 1);
  if (buracos.length) add("silencio", "AVISO", `silêncio total > 1,2 s em ${buracos.map(([s, e]) => `${mmss(s)} (${(e - s).toFixed(1)} s)`).join(", ")}`);
  else add("silencio", "OK", "nenhum buraco de som no meio");
}

// ---------- 3) imagem: preto, congelado, frame 0, final ----------
const LW = 36, LH = Math.round((36 * alt) / larg);
const raw = rodar("npx", ["remotion", "ffmpeg", "-hide_banner", "-v", "error", "-i", o.video, "-vf", `scale=${LW}:${LH},format=gray`, "-f", "image2pipe", "-c:v", "rawvideo", "-pix_fmt", "gray", "-"], { binario: true });
const buf = raw.stdout;
const tam = LW * LH;
const n = Math.floor(buf.length / tam);
const media = [], dif = [], difMax = [];
for (let f = 0; f < n; f++) {
  let s = 0, d = 0, m = 0;
  for (let p = 0; p < tam; p++) {
    const x = buf[f * tam + p];
    s += x;
    if (f) { const e = Math.abs(x - buf[(f - 1) * tam + p]); d += e; if (e > m) m = e; }
  }
  media.push(s / tam);
  dif.push(f ? d / tam : 99);
  difMax.push(f ? m : 255);
}
const corridas = (teste) => {
  const r = [];
  let a = -1;
  for (let f = 0; f <= n; f++) {
    if (f < n && teste(f)) { if (a < 0) a = f; }
    else if (a >= 0) { r.push([a, f - 1]); a = -1; }
  }
  return r;
};
const pretos = corridas((f) => media[f] < 8).filter(([a, b]) => b - a + 1 > 3);
const pretoMeio = pretos.filter(([a, b]) => a > 0 && b < n - 1);
if (pretoMeio.length) add("imagem", "FALHA", `quadro preto no meio: ${pretoMeio.map(([a, b]) => `${mmss(a / fps)} (${b - a + 1} quadros)`).join(", ")}`);
if (pretos.some(([a]) => a === 0)) add("imagem", "AVISO", "abre em preto: a capa automática da rede sai preta");
// parado de verdade = quadro repetido (média ~0,001, nenhum ponto muda > 2); pessoa quieta falando dá ~0,15
const parados = corridas((f) => dif[f] < 0.03 && difMax[f] <= 2);
const congelado = parados.filter(([a, b]) => (b - a + 1) / fps > 2.5 && a > 0 && b < n - 1);
if (congelado.length) add("imagem", "AVISO", `imagem parada > 2,5 s: ${congelado.map(([a, b]) => `${mmss(a / fps)} (${((b - a + 1) / fps).toFixed(1)} s)`).join(", ")} (ok se for tela de leitura)`);
const zero = parados.find(([a]) => a <= 1);
if (zero && (zero[1] + 1) / fps >= 0.5) add("imagem", "AVISO", `o começo fica parado ${((zero[1] + 1) / fps).toFixed(1)} s: nada parado no frame 0`);
const fimParado = parados.find(([, b]) => b === n - 1);
const holdFinal = fimParado ? (fimParado[1] - fimParado[0] + 1) / fps : 0;
add("final", holdFinal > 3 ? "AVISO" : "OK", holdFinal ? `termina com ${holdFinal.toFixed(1)} s de imagem parada${holdFinal > 3 ? " (encurte ou dê movimento)" : ""}` : "termina em movimento");
if (!n) add("imagem", "FALHA", "não consegui ler os quadros do vídeo");
else if (!pretoMeio.length && !congelado.length) add("imagem", "OK", `${n} quadros sem preto nem congelamento no meio`);

// ---------- 4) visão: rosto x texto x interface ----------
let visao = null;
if (o.visao) {
  const passo = Math.max(0.5, dur / 150);
  const dq = join(pasta, "quadros");
  rmSync(dq, { recursive: true, force: true });
  mkdirSync(dq);
  ffmpeg("-v", "error", "-i", o.video, "-r", String(1 / passo), "-vf", `scale=${formato === "9:16" ? 540 : 960}:-2`, "-q:v", "4", join(dq, "%05d.jpg"));
  const sw = rodar("swift", [join(AQUI, "visao.swift"), dq, String(passo), join(pasta, "visao.json"), join(pasta, "folha.jpg"), formato]);
  if (sw.status !== 0) add("visao", "AVISO", `não rodou o Vision: ${(sw.stderr || "").slice(-300)}`);
  else {
    visao = JSON.parse(readFileSync(join(pasta, "visao.json"), "utf8"));
    const inter = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
    const ZONAS = formato === "9:16"
      // interface real do Reels/TikTok em 1080x1920: barra de cima ~130 px, legenda/perfil/música ~380 px
      // embaixo, coluna de ícones ~140 px à direita só na metade de baixo (960–1540 px)
      ? [{ nome: "topo", x: 0, y: 0, w: 1, h: 130 / 1920 }, { nome: "base", x: 0, y: 1 - 380 / 1920, w: 1, h: 380 / 1920 }, { nome: "direita", x: 1 - 140 / 1080, y: 960 / 1920, w: 140 / 1080, h: 580 / 1920 }]
      : [];
    // texto: só conta se 60% dele estiver DENTRO da área (título e legenda encostados na borda são o padrão aprovado)
    const textoNaZona = (b) => ZONAS.find((z) => inter(b, z) / Math.max(1e-6, b.w * b.h) >= 0.6);
    const naZona = (b) => ZONAS.find((z) => { const cx = b.x + b.w / 2, cy = b.y + b.h / 2; return cx > z.x && cx < z.x + z.w && cy > z.y && cy < z.y + z.h; });
    const sobreRosto = [], rostoZona = [], textoZona = new Map(), pequenos = new Map();
    const rostoNaZona = [];
    const vistoZona = new Map(); // texto -> [primeiro t, último t seguido, nº de amostras seguidas, zona]
    let comRosto = 0;
    for (const q of visao.quadros) {
      const ts = q.textos.filter((t) => t.confianca >= 0.5 && t.texto.replace(/\W/g, "").length >= 3);
      if (q.rostos.length) comRosto++;
      for (const r of q.rostos) {
        if (ts.some((t) => inter(t, r) / (r.w * r.h) > 0.12)) sobreRosto.push(q.t);
        const z = textoNaZona(r); // rosto também: só se 60% dele estiver na área e por ≥ 1 s (entrada de cena não conta)
        if (z) rostoNaZona.push([q.t, z.nome]);
      }
      for (const t of ts) {
        const z = textoNaZona(t);
        if (z && t.h >= 0.02 && !/guimas$|^@/i.test(t.texto)) {
          // só conta texto que FICA na área (≥ 1 s): o que passa voando numa animação ninguém lê
          const k = t.texto, u = vistoZona.get(k);
          const seguido = u && q.t - u[1] <= Math.max(passo * 1.5, 0.8);
          const r = seguido ? [u[0], q.t, u[2] + 1, u[3]] : [q.t, q.t, 1, z.nome];
          vistoZona.set(k, r);
          if (r[1] - r[0] >= 1 - 1e-6 || (passo >= 1 && r[2] >= 2)) textoZona.set(k, textoZona.get(k) ?? `${mmss(r[0])} ${r[3]}`);
        }
        if (t.h < 0.018 && t.texto.length >= 12 && !/guimas$|^@/i.test(t.texto)) pequenos.set(t.texto, pequenos.get(t.texto) ?? mmss(q.t));
      }
    }
    const juntar = (ts) => { // agrupa segundos seguidos
      const r = [];
      for (const t of ts) { const u = r.at(-1); if (u && t - u[1] <= passo * 1.5) u[1] = t; else r.push([t, t]); }
      return r.map(([a, b]) => (a === b ? mmss(a) : `${mmss(a)}–${mmss(b)}`)).join(", ");
    };
    for (let k = 0; k < rostoNaZona.length; k++) { // corridas de amostras seguidas com duração >= 1 s
      let j = k;
      while (j + 1 < rostoNaZona.length && rostoNaZona[j + 1][0] - rostoNaZona[j][0] <= Math.max(passo * 1.5, 0.8)) j++;
      if (rostoNaZona[j][0] - rostoNaZona[k][0] >= 1 - 1e-6 || (passo >= 1 && j > k)) rostoZona.push(`${mmss(rostoNaZona[k][0])} ${rostoNaZona[k][1]}`);
      k = j;
    }
    add("rosto", "INFO", `rosto em ${comRosto} de ${visao.quadros.length} quadros analisados (1 a cada ${passo.toFixed(1)} s)`);
    if (sobreRosto.length) add("rosto", "FALHA", `texto em cima do rosto em ${juntar([...new Set(sobreRosto)])}`);
    else if (comRosto) add("rosto", "OK", "nenhum texto em cima do rosto");
    if (rostoZona.length) add("rosto", "AVISO", `rosto na área da interface da rede: ${rostoZona.slice(0, 6).join(", ")}${rostoZona.length > 6 ? "…" : ""}`);
    if (textoZona.size) add("texto", "AVISO", `${textoZona.size} texto(s) dentro da área da interface (ver vermelho na folha): ${[...textoZona].slice(0, 5).map(([t, w]) => `"${t.slice(0, 30)}" ${w}`).join("; ")}${textoZona.size > 5 ? "…" : ""}`);
    else if (ZONAS.length) add("texto", "OK", "textos fora da área da interface");
    if (pequenos.size) add("texto", "INFO", `${pequenos.size} texto(s) pequenos (< 1,8% da altura), difíceis de ler no celular: ${[...pequenos].slice(0, 5).map(([t, w]) => `"${t.slice(0, 30)}" ${w}`).join("; ")}${pequenos.size > 5 ? "…" : ""}`);
    rmSync(dq, { recursive: true, force: true });
  }
}

// ---------- relatório ----------
const icone = { OK: "✅", AVISO: "⚠️", FALHA: "❌", INFO: "ℹ️" };
const falhas = itens.filter((i) => i.nivel === "FALHA").length, avisos = itens.filter((i) => i.nivel === "AVISO").length;
const veredito = falhas ? `❌ ${falhas} falha(s), ${avisos} aviso(s): corrija antes de entregar` : avisos ? `⚠️ sem falha, ${avisos} aviso(s): confira na folha` : "✅ tudo certo nas medidas";
writeFileSync(join(pasta, "checagem.json"), JSON.stringify({ video: o.video, formato, duracao: dur, fps, volume, itens }, null, 1));
writeFileSync(join(pasta, "relatorio.md"), [
  `# Checagem de entrega — ${basename(o.video)}`,
  "",
  `**${veredito}**`,
  "",
  "| | Regra | Resultado |",
  "|---|---|---|",
  ...itens.map((i) => `| ${icone[i.nivel]} | ${i.regra} | ${i.texto.replace(/\|/g, "/")} |`),
  "",
  visao ? "Folha de quadros: `folha.jpg` (verde = rosto, amarelo = texto, vermelho = área da interface da rede)." : "",
  "",
  "As medidas não julgam gosto: ainda falta assistir inteiro, ouvir as emendas e ler as legendas.",
].join("\n"));
console.log(`${veredito}\n` + itens.filter((i) => i.nivel !== "OK").map((i) => `${i.nivel.padEnd(5)} ${i.regra}: ${i.texto}`).join("\n") + `\nrelatório: ${join(pasta, "relatorio.md")}`);
process.exit(falhas ? 1 : 0);
