// Corta um arquivo pequeno por trecho do roteiro (public/midia/blocos/<id>.mp4), com FOLGA
// segundos antes e depois, a partir das cópias grandes (tour.mp4 e tr-*.mp4). Quadro-chave a
// cada 10 quadros: o Studio pula para qualquer ponto na hora, sem tela preta nem áudio trocado.
// Também corta as imagens de apoio do gancho (apoio-<s>.mp4). Refaz só o que falta ou mudou.
// Uso (de sb plast/edicao): node scripts/cortar-blocos.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";

export const FOLGA = 0.5;
const TR = [20, 1350, 1570, 1840, 2090, 2475, 2570, 3870, 4330, 4540, 6090];
const DIR = "public/midia/blocos";
fs.mkdirSync(DIR, { recursive: true });
const registro = fs.existsSync(`${DIR}/registro.json`) ? JSON.parse(fs.readFileSync(`${DIR}/registro.json`, "utf8")) : {};

const cortar = (nome, src, ini, dur) => {
  const chave = `${src}@${ini.toFixed(2)}+${dur.toFixed(2)}`;
  const saida = `${DIR}/${nome}.mp4`;
  if (registro[nome] === chave && fs.existsSync(saida)) return;
  execFileSync("npx", ["remotion", "ffmpeg", "-v", "error", "-y", "-ss", ini.toFixed(3), "-t", dur.toFixed(3), "-i", src,
    "-c:v", "libx264", "-crf", "16", "-preset", "fast", "-g", "10", "-keyint_min", "10", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-movflags", "+faststart", saida], { stdio: "inherit" });
  registro[nome] = chave;
  console.log(`pronto: ${nome}`);
};

const cortes = JSON.parse(fs.readFileSync("src/cortes.json", "utf8"));
for (const bl of cortes) {
  if (!bl.f) continue;
  let src = "public/midia/tour.mp4";
  let base = 0;
  if (bl.f === "tr") {
    base = TR.filter((x) => x <= bl.a).pop();
    src = `public/midia/tr-${base}.mp4`;
  }
  const ini = Math.max(0, bl.a - base - FOLGA);
  cortar(bl.id, src, ini, bl.b - bl.a + 2 * FOLGA);
}
for (const s of [245, 305, 515]) cortar(`apoio-${s}`, "public/midia/tour.mp4", s, 3);
fs.writeFileSync(`${DIR}/registro.json`, JSON.stringify(registro, null, 1));
console.log("### BLOCOS PRONTOS");
