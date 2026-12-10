import cortes from "./cortes.json";
import ganhos from "./ganhos.json";

// Linha do tempo: cada bloco do roteiro (já com os cortes encaixados no silêncio) vira um
// trecho em sequência. Os elementos visuais são marcados pelo segundo ORIGINAL da fala
// (q("f6a", 328.06)), então continuam no lugar certo se um corte mudar.
export const FPS = 30;

export type Fonte = "tour" | "tr";
type BlocoBruto = { id: string; f?: Fonte; a?: number; b?: number; tipo?: string; dur?: number; texto?: string };
export type Bloco = BlocoBruto & { ini: number; dur: number };

let t = 0;
export const BLOCOS: Bloco[] = (cortes as BlocoBruto[]).map((bl) => {
  const dur = bl.f ? Math.round((bl.b! - bl.a!) * FPS) : bl.dur!;
  const o = { ...bl, ini: t, dur };
  t += dur;
  return o;
});
export const DURACAO = t;

export const bloco = (id: string): Bloco => {
  const b = BLOCOS.find((x) => x.id === id);
  if (!b) throw new Error(`bloco ${id} não existe`);
  return b;
};

// quadro de saída do segundo original s dentro do bloco id (sem s: início do bloco)
export const q = (id: string, s?: number): number => {
  const b = bloco(id);
  if (s === undefined) return b.ini;
  if (!b.f || s < b.a! - 0.01 || s > b.b! + 0.01) throw new Error(`${s}s fora do bloco ${id} (${b.a}–${b.b})`);
  return b.ini + Math.round((s - b.a!) * FPS);
};
export const fimDe = (id: string) => bloco(id).ini + bloco(id).dur;

// cópias SDR: tour inteiro (1920x1080) e trechos do treinamento (2560x1440). A composição usa o
// arquivo pequeno de cada trecho (public/midia/blocos/<id>.mp4, scripts/cortar-blocos.mjs), que
// começa FOLGA segundos antes do corte.
export const FOLGA = 0.5;
const TRECHOS_TR: [number, number][] = [
  [20, 1000],
  [1350, 120],
  [1570, 60],
  [1840, 170],
  [2090, 270],
  [2475, 45],
  [2570, 160],
  [3870, 170],
  [4330, 55],
  [4540, 140],
  [6090, 35],
];
export const proxy = (bl: { id: string; f?: Fonte; a?: number }) => {
  if (bl.f === "tour") return { src: `midia/blocos/${bl.id}.mp4`, w: 1920, h: 1080 };
  const tr = TRECHOS_TR.find(([ini, dur]) => bl.a! >= ini && bl.a! < ini + dur);
  if (!tr) throw new Error(`sem cópia do treinamento para ${bl.a}s`);
  return { src: `midia/blocos/${bl.id}.mp4`, w: 2560, h: 1440 };
};

// ganho linear (dB) de cada bloco para chegar a -15,5 LUFS sem passar de -1,5 dBTP
export const ganhoDb = (id: string): number => (ganhos as Record<string, number>)[id] ?? 0;

// câmera virtual no treinamento (câmera fixa em 4K): centro (x, y) em px da cópia 2560x1440 e zoom
// (1 = quadro inteiro). Sem entrada: quadro inteiro.
export type Cam = { x: number; y: number; z: number };
const GUIMAS = (x: number, y = 780, z = 1.7): Cam => ({ x, y, z });
const VITOR: Cam = { x: 330, y: 860, z: 1.9 };
export const CAM: Record<string, Cam> = {
  g2: { ...VITOR, z: 2.1 },
  s1a: GUIMAS(1560),
  s1b: GUIMAS(1540, 780, 1.85),
  s1c: GUIMAS(1440),
  s2a: GUIMAS(1660),
  s2b: GUIMAS(1660, 780, 1.85),
  s3a: VITOR,
  s3b: { ...VITOR, z: 2.2 },
  s5a: GUIMAS(1660),
  s5b: GUIMAS(1600, 780, 1.85),
  s6a: { x: 1280, y: 720, z: 1.04 },
  s6b: { x: 1280, y: 720, z: 1.04 },
  s7a: GUIMAS(1700, 760, 1.5),
  s7b: GUIMAS(1700),
  s7c: GUIMAS(1700, 780, 1.9),
  s7d: GUIMAS(1600),
  s8: GUIMAS(1640, 800, 1.8),
  s9a: { x: 1280, y: 720, z: 1.04 },
  s9b: { x: 1280, y: 720, z: 1.04 },
};
