import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COR, FAIXA, Tema } from "./marca";

// Onda de pontos (elemento gráfico do guia): malha de pontos que ondula devagar.
export const OndaPontos: React.FC<{ tema?: Tema; opacidade?: number; altura?: number; topo?: number }> = ({
  tema = "escuro",
  opacidade = 1,
  altura,
  topo,
}) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const h = altura ?? height * 0.42;
  const y0 = topo ?? height - h * 0.95;
  const colunas = Math.round(width / 22);
  const linhas = 13;
  const t = f / 30;
  const pontos: React.ReactNode[] = [];
  for (let l = 0; l < linhas; l++) {
    for (let c = 0; c < colunas; c++) {
      const x = (c / (colunas - 1)) * width;
      const fase = c * 0.11 + t * 0.6 + l * 0.32;
      const y = y0 + (l / linhas) * h * 0.55 + Math.sin(fase) * h * 0.16 + Math.sin(c * 0.04 - t * 0.3) * h * 0.12;
      const brilho = 0.25 + 0.75 * Math.pow((Math.sin(fase + 1.2) + 1) / 2, 2);
      const r = 1.3 + 1.6 * brilho * (1 - l / linhas / 1.6);
      pontos.push(<circle key={`${l}-${c}`} cx={x} cy={y} r={r} opacity={brilho * (1 - l / (linhas + 3))} />);
    }
  }
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, opacity: opacidade }}>
      <defs>
        <linearGradient id="ondaCor" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={tema === "escuro" ? COR.verde : COR.verdeEscuro} stopOpacity="0.15" />
          <stop offset="0.45" stopColor={COR.verde} />
          <stop offset="1" stopColor={tema === "escuro" ? COR.ciano : COR.azul} stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <g fill="url(#ondaCor)">{pontos}</g>
    </svg>
  );
};

// Rede de conexões (ecossistema): nós que pulsam ligados por linhas finas.
const NOS = [
  [0.08, 0.18], [0.2, 0.08], [0.31, 0.22], [0.15, 0.34], [0.72, 0.12], [0.86, 0.2],
  [0.93, 0.07], [0.8, 0.33], [0.64, 0.26], [0.04, 0.5], [0.96, 0.45],
] as const;
const LIGACOES = [[0, 1], [1, 2], [0, 3], [2, 3], [4, 5], [5, 6], [5, 7], [4, 8], [8, 7], [3, 9], [7, 10]] as const;

export const Rede: React.FC<{ tema?: Tema; opacidade?: number }> = ({ tema = "escuro", opacidade = 1 }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cor = tema === "escuro" ? COR.verde : COR.verdeEscuro;
  const pos = NOS.map(([x, y], i) => [
    x * width + Math.sin(f / 50 + i) * 8,
    y * height + Math.cos(f / 60 + i * 1.7) * 8,
  ]);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, opacity: opacidade }}>
      {LIGACOES.map(([a, b], i) => (
        <line key={i} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} stroke={cor} strokeOpacity={0.22} strokeWidth={1.5} />
      ))}
      {pos.map(([x, y], i) => {
        const p = (Math.sin(f / 18 + i * 1.3) + 1) / 2;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={10 + p * 10} fill={cor} opacity={0.08 * p} />
            <circle cx={x} cy={y} r={4} fill={cor} opacity={0.55 + 0.45 * p} />
          </g>
        );
      })}
    </svg>
  );
};

// Fundo da marca. Escuro = grafite com brilho petróleo e verde; claro = branco com verde claro.
export const Fundo: React.FC<{ tema?: Tema; semOnda?: boolean; semRede?: boolean }> = ({
  tema = "escuro",
  semOnda,
  semRede,
}) => {
  const f = useCurrentFrame();
  const deriva = Math.sin(f / 90) * 4;
  const base =
    tema === "escuro"
      ? `radial-gradient(ellipse at ${30 + deriva}% 20%, ${COR.petroleo} 0%, transparent 60%),
         radial-gradient(ellipse at ${80 - deriva}% 90%, rgba(0,106,61,0.55) 0%, transparent 55%),
         ${COR.grafite}`
      : `radial-gradient(ellipse at ${25 + deriva}% 15%, ${COR.verdeClaro} 0%, transparent 60%),
         radial-gradient(ellipse at ${85 - deriva}% 85%, rgba(0,82,204,0.08) 0%, transparent 55%),
         #FAFCFB`;
  return (
    <AbsoluteFill style={{ background: base }}>
      {!semRede && <Rede tema={tema} opacidade={tema === "escuro" ? 0.8 : 0.6} />}
      {!semOnda && <OndaPontos tema={tema} opacidade={tema === "escuro" ? 0.85 : 0.7} />}
    </AbsoluteFill>
  );
};

// Faixa com as cores da marca, desenhada da esquerda para a direita (progresso 0→1).
export const Faixa: React.FC<{
  largura: number;
  altura?: number;
  progresso?: number;
  cores?: string[];
  arredondada?: boolean;
}> = ({ largura, altura = 10, progresso = 1, cores = FAIXA, arredondada = true }) => (
  <div
    style={{
      width: largura,
      height: altura,
      display: "flex",
      borderRadius: arredondada ? altura / 2 : 0,
      overflow: "hidden",
      clipPath: `inset(0 ${(1 - progresso) * 100}% 0 0)`,
      boxShadow: "0 0 0 1px rgba(255,255,255,0.06)",
    }}
  >
    {cores.map((c, i) => (
      <div key={i} style={{ flex: 1, background: c }} />
    ))}
  </div>
);

export const usaProgresso = (ini: number, dur: number) => {
  const f = useCurrentFrame();
  return interpolate(f, [ini, ini + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
};
