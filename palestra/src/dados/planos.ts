import { Easing, interpolate } from "remotion";

// Plano de câmera da palestra inteira (tempos em s da palestra editada).
// - Cada emenda (pausa cortada) troca de plano de uma vez: o corte seco disfarça o pulo.
// - Trechos longos sem emenda ganham movimento lento (aproxima/afasta em 3 s) a cada ~20 s.
// - Com painel de slide aberto, o palestrante vai para a esquerda e o zoom fica entre 1,35 e 1,5.

// planos em ciclo: aberto, médio, fechado… (zoom sobre a gravação 1920x1080)
const CICLO = [1.42, 1.62, 1.34, 1.74, 1.5, 1.38, 1.68, 1.46];
const DERIVA = 0.05; // aproximação lenta dentro de cada plano
const PASSO_LONGO = 20; // s entre movimentos num trecho longo sem emenda
const TRANSICAO = 3; // s do movimento suave entre planos
const RAMPA_PAINEL = 0.9; // s para o palestrante ir para a esquerda/voltar

type Plano = { ini: number; fim: number; zoom: number; seco: boolean };

export const criarPlanos = (duracao: number, emendas: number[], paineis: [number, number][]) => {
  // limites de plano: emendas (secas) + divisões suaves nos trechos longos
  const limites: { t: number; seco: boolean }[] = [];
  const marcas = [0, ...emendas, duracao];
  for (let i = 0; i < marcas.length - 1; i++) {
    const a = marcas[i];
    const b = marcas[i + 1];
    if (i > 0) limites.push({ t: a, seco: true });
    const n = Math.floor((b - a) / PASSO_LONGO);
    for (let k = 1; k < n; k++) limites.push({ t: a + ((b - a) * k) / n, seco: false });
  }
  const planos: Plano[] = [];
  let ini = 0;
  let seco = true;
  limites.forEach((l, i) => {
    planos.push({ ini, fim: l.t, zoom: CICLO[i % CICLO.length], seco });
    ini = l.t;
    seco = l.seco;
  });
  planos.push({ ini, fim: duracao, zoom: CICLO[limites.length % CICLO.length], seco });

  const acharPlano = (s: number) => {
    let lo = 0;
    let hi = planos.length - 1;
    while (lo < hi) {
      const m = (lo + hi + 1) >> 1;
      if (planos[m].ini <= s) lo = m;
      else hi = m - 1;
    }
    return lo;
  };

  // presença do painel (0 → 1) com rampas suaves
  const presenca = (s: number) => {
    let p = 0;
    for (const [a, b] of paineis) {
      if (s < a - RAMPA_PAINEL || s > b + RAMPA_PAINEL) continue;
      p = Math.max(
        p,
        interpolate(s, [a - 0.2, a + RAMPA_PAINEL - 0.2, b - 0.3, b + RAMPA_PAINEL - 0.3], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.sin),
        }),
      );
    }
    return p;
  };

  const zoomBase = (s: number) => {
    const i = acharPlano(s);
    const pl = planos[i];
    const deriva = pl.zoom + DERIVA * ((s - pl.ini) / Math.max(1, pl.fim - pl.ini));
    if (pl.seco || i === 0) return deriva;
    // entrada suave vinda do plano anterior
    const ant = planos[i - 1];
    const fimAnt = ant.zoom + DERIVA;
    return interpolate(s, [pl.ini, pl.ini + TRANSICAO], [fimAnt, deriva], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.sin),
    });
  };

  return {
    zoom: (s: number) => {
      const z = zoomBase(s);
      const p = presenca(s);
      return z + (Math.min(1.5, Math.max(1.35, z)) - z) * p;
    },
    alvoX: (s: number) => 960 + (500 - 960) * presenca(s),
  };
};
