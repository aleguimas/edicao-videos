// Encaixa cada corte do roteiro no ponto mais silencioso perto do tempo do Whisper,
// para nenhuma emenda cair no meio de palavra. Lê o áudio em cache da transcrição
// (f32 mono 16 kHz) e grava src/cortes.json. Uso (de sb plast/edicao): node scripts/ajustar-cortes.mjs
import fs from "node:fs";

const SR = 16000;
const AUDIO = {
  tour: "../transcricao/tour-fabrica/audio-16k.f32",
  tr: "../transcricao/treinamento/audio-16k.f32",
};
const ondas = {};
for (const [k, arq] of Object.entries(AUDIO)) {
  const b = fs.readFileSync(arq);
  ondas[k] = new Float32Array(b.buffer, b.byteOffset, b.byteLength / 4);
}

const JAN = 0.02; // janela de 20 ms
const rms = (w, t) => {
  const i0 = Math.max(0, Math.round(t * SR));
  const n = Math.round(JAN * SR);
  let s = 0;
  for (let i = i0; i < i0 + n && i < w.length; i++) s += w[i] * w[i];
  return Math.sqrt(s / n);
};
const db = (x) => 20 * Math.log10(x + 1e-9);

// ponto mais quieto em [de, ate]; empate → o mais perto do tempo original
const quieto = (w, de, ate, ref) => {
  let melhor = ref;
  let min = Infinity;
  for (let t = de; t <= ate; t += 0.01) {
    const r = rms(w, t) * (1 + Math.abs(t - ref) * 0.5);
    if (r < min) {
      min = r;
      melhor = t;
    }
  }
  return melhor;
};

const roteiro = JSON.parse(fs.readFileSync("src/roteiro.json", "utf8"));
const saida = [];
for (const bl of roteiro.blocos) {
  if (!bl.f) {
    saida.push(bl);
    continue;
  }
  const w = ondas[bl.f];
  const a = quieto(w, bl.a - 0.35, bl.a + 0.1, bl.a);
  const b = quieto(w, bl.b - 0.1, bl.b + 0.35, bl.b);
  const nivelA = db(rms(w, a));
  const nivelB = db(rms(w, b + -JAN));
  const aviso = nivelA > -38 || nivelB > -38 ? "  << conferir" : "";
  console.log(`${bl.id.padEnd(8)} ${bl.a.toFixed(2)}→${a.toFixed(2)} (${nivelA.toFixed(0)} dB)   ${bl.b.toFixed(2)}→${b.toFixed(2)} (${nivelB.toFixed(0)} dB)${aviso}`);
  saida.push({ ...bl, a: +a.toFixed(2), b: +b.toFixed(2) });
}
fs.writeFileSync("src/cortes.json", JSON.stringify(saida, null, 1));
