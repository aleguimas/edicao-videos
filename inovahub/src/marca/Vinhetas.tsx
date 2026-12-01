import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Faixa, Fundo } from "./Fundo";
import { LogoAnimada, proporcaoLogo } from "./LogoAnimada";
import { COR, FONTE, FRASES, Tema } from "./marca";
import { carregarFontes } from "./fonte";

carregarFontes();

const ease = { easing: Easing.bezier(0.22, 1, 0.36, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Texto que sobe e aparece a partir do quadro `ini`.
export const Sobe: React.FC<{ ini: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  ini,
  children,
  style,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [ini, ini + 18], [0, 1], ease);
  return (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * 30}px)`, filter: `blur(${(1 - p) * 6}px)`, ...style }}>
      {children}
    </div>
  );
};

export const Rotulo: React.FC<{ children: React.ReactNode; cor?: string; tamanho?: number }> = ({
  children,
  cor = COR.verde,
  tamanho = 28,
}) => (
  <div
    style={{
      fontFamily: FONTE.subtitulo,
      fontWeight: 600,
      fontSize: tamanho,
      letterSpacing: "0.22em",
      color: cor,
      textTransform: "uppercase",
    }}
  >
    {children}
  </div>
);

export const Titulo: React.FC<{ children: React.ReactNode; tamanho?: number; cor?: string; largura?: number }> = ({
  children,
  tamanho = 84,
  cor = COR.texto,
  largura = 1500,
}) => (
  <div
    style={{
      fontFamily: FONTE.titulo,
      fontWeight: 800,
      fontSize: tamanho,
      lineHeight: 1.05,
      letterSpacing: "-0.01em",
      color: cor,
      textAlign: "center",
      maxWidth: largura,
      textWrap: "balance",
    }}
  >
    {children}
  </div>
);

// Fade nos últimos quadros (para cortar limpo para o conteúdo).
const useSaida = (quadros = 12) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return interpolate(f, [durationInFrames - quadros, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

export type AberturaProps = { rotulo?: string; titulo: string; tema?: Tema };

// Abertura (5 s = 150 quadros): árvore cresce, logo monta, sobe e dá lugar a rótulo + título.
export const Abertura: React.FC<AberturaProps> = ({ rotulo, titulo, tema = "escuro" }) => {
  const saida = useSaida();
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  const larguraLogo = vertical ? 760 : 640;
  const alturaLogo = larguraLogo * proporcaoLogo();
  const sobe = interpolate(f, [62, 86], [0, 1], ease);
  const deslocamento = vertical ? -330 : -205;
  const cor = tema === "escuro" ? COR.texto : COR.textoEscuro;
  return (
    <AbsoluteFill style={{ opacity: saida }}>
      <Fundo tema={tema} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ transform: `translateY(${deslocamento * sobe}px) scale(${1 - 0.42 * sobe})` }}>
          <LogoAnimada largura={larguraLogo} tema={tema} atraso={4} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingTop: vertical ? alturaLogo * 0.55 + 120 : alturaLogo * 0.5 + 40,
          gap: 28,
        }}
      >
        {rotulo && (
          <Sobe ini={80}>
            <Rotulo>{rotulo}</Rotulo>
          </Sobe>
        )}
        <Sobe ini={88}>
          <Titulo tamanho={vertical ? 92 : 84} largura={vertical ? 900 : 1500} cor={cor}>
            {titulo}
          </Titulo>
        </Sobe>
        <Sobe ini={98}>
          <Faixa largura={vertical ? 420 : 360} altura={8} progresso={interpolate(f, [98, 124], [0, 1], ease)} />
        </Sobe>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export type EncerramentoProps = { frase?: string; chamada?: string; tema?: Tema };

// Encerramento (6 s = 180 quadros): logo, assinatura da marca, faixa e site.
export const Encerramento: React.FC<EncerramentoProps> = ({
  frase = FRASES.assinatura,
  chamada = FRASES.site,
  tema = "escuro",
}) => {
  const saida = useSaida(18);
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  const cor = tema === "escuro" ? COR.texto : COR.textoEscuro;
  const suave = tema === "escuro" ? COR.textoSuave : COR.textoEscuroSuave;
  return (
    <AbsoluteFill style={{ opacity: saida }}>
      <Fundo tema={tema} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: vertical ? 64 : 44 }}>
        <LogoAnimada largura={vertical ? 640 : 440} tema={tema} atraso={2} />
        <Sobe ini={58}>
          <Titulo tamanho={vertical ? 76 : 64} largura={vertical ? 880 : 1400} cor={cor}>
            {frase}
          </Titulo>
        </Sobe>
        <Sobe ini={70} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
          <Faixa largura={vertical ? 520 : 460} altura={8} progresso={interpolate(f, [70, 100], [0, 1], ease)} />
          <div style={{ fontFamily: FONTE.corpo, fontWeight: 500, fontSize: vertical ? 40 : 32, color: suave, letterSpacing: "0.02em" }}>
            {chamada}
          </div>
        </Sobe>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
