// Trechos da palestra que entram no vídeo, em segundos do arquivo public/video/palestra.mp4
// (que começa em 325 s = 05:25 do original). Gerado a partir de transcricao/legendas.json:
// abre no "Boa tarde", pula a dinâmica (05:34–06:10) e encurta pausas de mais de 2 s para ~0,9 s.
// Fim no "Ano que vem a gente fala de agentes de IA" (55:41).
export const ORIGEM = 325;

export const TRECHOS: { ini: number; fim: number }[] = [
  { ini: 5.7, fim: 8.86 },
  { ini: 44.62, fim: 77.42 },
  { ini: 78.68, fim: 86.76 },
  { ini: 88.08, fim: 95.66 },
  { ini: 97.6, fim: 102.48 },
  { ini: 104.22, fim: 148.58 },
  { ini: 149.76, fim: 173.4 },
  { ini: 175.2, fim: 185.28 },
  { ini: 186.98, fim: 231.78 },
  { ini: 233.28, fim: 330.82 },
  { ini: 332.7, fim: 334.44 },
  { ini: 336.04, fim: 340.96 },
  { ini: 342.28, fim: 374.92 },
  { ini: 376.06, fim: 377.5 },
  { ini: 378.76, fim: 382.16 },
  { ini: 384.24, fim: 405.62 },
  { ini: 407.92, fim: 409.82 },
  { ini: 411.86, fim: 729.4 },
  { ini: 730.58, fim: 746.78 },
  { ini: 748.74, fim: 959.54 },
  { ini: 960.96, fim: 1022.9 },
  { ini: 1024.62, fim: 1127.8 },
  { ini: 1129.12, fim: 1137.6 },
  { ini: 1139.22, fim: 1147.18 },
  { ini: 1148.78, fim: 1167.8 },
  { ini: 1169.54, fim: 1210.76 },
  { ini: 1212.2, fim: 1272.12 },
  { ini: 1273.78, fim: 1330.62 },
  { ini: 1332.08, fim: 1342.16 },
  { ini: 1343.48, fim: 1360.8 },
  { ini: 1362.02, fim: 1373.5 },
  { ini: 1375.02, fim: 1435.06 },
  { ini: 1437.64, fim: 1439.04 },
  { ini: 1441.72, fim: 1541.86 },
  { ini: 1545.02, fim: 1644.62 },
  { ini: 1646.52, fim: 1773.6 },
  { ini: 1775.46, fim: 1787.6 },
  { ini: 1789.42, fim: 1793.62 },
  { ini: 1796.7, fim: 1879.52 },
  { ini: 1880.96, fim: 1924.66 },
  { ini: 1926.22, fim: 1998.28 },
  { ini: 1999.56, fim: 2064.94 },
  { ini: 2066.06, fim: 2072.84 },
  { ini: 2074.44, fim: 2082.5 },
  { ini: 2083.76, fim: 2092.94 },
  { ini: 2095.88, fim: 2100.96 },
  { ini: 2103.14, fim: 2138.06 },
  { ini: 2140.06, fim: 2163.76 },
  { ini: 2165.4, fim: 2342.08 },
  { ini: 2343.28, fim: 2374.26 },
  { ini: 2376.36, fim: 2377.7 },
  { ini: 2379.08, fim: 2389.22 },
  { ini: 2391.7, fim: 2447.08 },
  { ini: 2448.22, fim: 2466.52 },
  { ini: 2470.16, fim: 2481.84 },
  { ini: 2484.82, fim: 2538.54 },
  { ini: 2539.68, fim: 2585.94 },
  { ini: 2587.86, fim: 2745.48 },
  { ini: 2746.64, fim: 2758 },
  { ini: 2759.98, fim: 2772.94 },
  { ini: 2774.1, fim: 2875.68 },
  { ini: 2876.96, fim: 3001.14 },
  { ini: 3002.32, fim: 3016.2 },
];

// Duração da palestra editada (s): 2868.66
export const DURACAO_PALESTRA = TRECHOS.reduce((s, t) => s + t.fim - t.ini, 0);

// Converte um instante do vídeo ORIGINAL (segundos, como na transcrição) para o instante
// na palestra editada. Instantes dentro de uma pausa cortada caem no ponto da emenda.
export const t = (original: number): number => {
  const arq = original - ORIGEM;
  let acc = 0;
  for (const tr of TRECHOS) {
    if (arq < tr.ini) return acc;
    if (arq <= tr.fim) return acc + arq - tr.ini;
    acc += tr.fim - tr.ini;
  }
  return acc;
};

// Instantes (s da palestra editada) das emendas, para a câmera trocar de plano nelas.
export const EMENDAS: number[] = TRECHOS.slice(1).map((_, i) =>
  TRECHOS.slice(0, i + 1).reduce((s, tr) => s + tr.fim - tr.ini, 0),
);
