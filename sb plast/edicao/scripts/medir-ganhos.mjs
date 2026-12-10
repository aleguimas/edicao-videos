// Mede cada trecho de fala nas cópias (public/midia) e calcula o ganho LINEAR para -15,5 LUFS
// com pico <= -1,5 dBTP. Trechos da mesma pessoa no mesmo arquivo recebem o mesmo ganho
// (mediana do grupo), para o volume não "pular" entre emendas. Grava src/ganhos.json.
// Uso (de sb plast/edicao): node scripts/medir-ganhos.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const ALVO = -15.5;
const PICO = -1.5;
const FOLGA_SALA = 0.8; // a trilha soma nos picos da sala: ganho 0,8 dB menor (medido no mix)
const TR = [20, 1350, 1570, 1840, 2090, 2475, 2570, 3870, 4330, 4540, 6090];
// grupos: quem fala em cada trecho (mesma voz e mesmo microfone)
const GRUPO = (id) => {
  if (id.startsWith("f") || id === "g1") return "tour";
  if (["g2", "s3a", "s3b"].includes(id)) return "vitor-sala";
  if (["s6a", "s6b", "s9a", "s9b"].includes(id)) return "caio-sala";
  return "guimas-sala";
};

const medirJson = (src, ini, dur) => {
  const r = execFileSync("sh", ["-c", `npx remotion ffmpeg -hide_banner -ss ${ini} -t ${dur} -i "${src}" -vn -af loudnorm=print_format=json -f null - 2>&1`], { encoding: "utf8" });
  const j = JSON.parse(r.match(/\{[^{}]*"input_i"[^{}]*\}/)[0]);
  return { i: Number(j.input_i), tp: Number(j.input_tp) };
};

const cortes = JSON.parse(fs.readFileSync("src/cortes.json", "utf8"));
const medidas = {};
for (const bl of cortes) {
  if (!bl.f) continue;
  let src = "public/midia/tour.mp4";
  let base = 0;
  if (bl.f === "tr") {
    base = TR.filter((x) => x <= bl.a).pop();
    src = `public/midia/tr-${base}.mp4`;
  }
  if (!fs.existsSync(src)) {
    console.log(`${bl.id}: falta ${src}`);
    continue;
  }
  const m = medirJson(src, (bl.a - base).toFixed(2), (bl.b - bl.a).toFixed(2));
  medidas[bl.id] = m;
  console.log(`${bl.id.padEnd(6)} ${GRUPO(bl.id).padEnd(12)} ${m.i.toFixed(1)} LUFS  pico ${m.tp.toFixed(1)}`);
}
const grupos = {};
for (const [id, m] of Object.entries(medidas)) (grupos[GRUPO(id)] ??= []).push({ id, ...m });
const ganhos = {};
// tour: um ganho só (mesmo microfone, níveis parecidos); sala: ganho por trecho (cada um fala de um lugar)
for (const [g, lista] of Object.entries(grupos)) {
  const ord = lista.map((x) => x.i).sort((a, b) => a - b);
  const med = ord[Math.floor(ord.length / 2)];
  const picoMax = Math.max(...lista.map((x) => x.tp));
  for (const x of lista) {
    const ganho = g === "tour" ? Math.min(ALVO - med, PICO - picoMax) : Math.min(ALVO - x.i, PICO - x.tp) - FOLGA_SALA;
    ganhos[x.id] = +ganho.toFixed(2);
    console.log(`${x.id.padEnd(6)} ${g.padEnd(12)} ganho ${ganho.toFixed(1)} dB → ${(x.i + ganho).toFixed(1)} LUFS`);
  }
}
fs.writeFileSync("src/ganhos.json", JSON.stringify(ganhos, null, 1));
