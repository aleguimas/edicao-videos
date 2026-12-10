import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Faixa, Fundo } from "./Fundo";
import { LogoAnimada } from "./LogoAnimada";
import { COR, FAIXA_BRASIL, FONTE, Tema } from "./marca";
import { carregarFontes } from "./fonte";
import { Rotulo, Sobe, Titulo } from "./Vinhetas";

carregarFontes();

// Peças para usar POR CIMA do vídeo. Todas entram e saem sozinhas dentro da duração
// da <Sequence> onde forem colocadas.

const ease = { easing: Easing.bezier(0.22, 1, 0.36, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Entrada (0→1) nos primeiros quadros e saída (1→0) nos últimos.
const useEntradaSaida = (entrada = 16, saida = 12) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const e = interpolate(f, [0, entrada], [0, 1], ease);
  const s = interpolate(f, [durationInFrames - saida, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { e, s, f };
};

const CARTAO_ESCURO = "rgba(13,17,23,0.82)";

// ── Legenda de nome (lower third) ─────────────────────────────────────────────
// Cartão escuro com barra da bandeira à esquerda: nome (Exo 2) + cargo/empresa (Inter).
export const LegendaNome: React.FC<{ nome: string; cargo?: string }> = ({ nome, cargo }) => {
  const { e, s, f } = useEntradaSaida(18, 12);
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  const barra = interpolate(f, [0, 14], [0, 1], ease);
  const texto = interpolate(f, [8, 26], [0, 1], ease);
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: vertical ? "center" : "flex-start",
        padding: vertical ? "0 0 470px 0" : "0 0 110px 110px",
        opacity: s,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "stretch",
          background: CARTAO_ESCURO,
          backdropFilter: "blur(14px)",
          borderRadius: 18,
          overflow: "hidden",
          clipPath: `inset(0 ${(1 - e) * 100}% 0 0 round 18px)`,
          boxShadow: "0 18px 50px rgba(0,0,0,0.35)",
        }}
      >
        <div style={{ width: 12, display: "flex", flexDirection: "column", transform: `scaleY(${barra})`, transformOrigin: "top" }}>
          {FAIXA_BRASIL.map((c) => (
            <div key={c} style={{ flex: 1, background: c }} />
          ))}
        </div>
        <div
          style={{
            padding: vertical ? "30px 44px 32px 36px" : "26px 46px 28px 34px",
            opacity: texto,
            transform: `translateX(${(1 - texto) * -20}px)`,
          }}
        >
          <div style={{ fontFamily: FONTE.titulo, fontWeight: 800, fontSize: vertical ? 58 : 50, color: COR.texto, lineHeight: 1.05 }}>
            {nome}
          </div>
          {cargo && (
            <div
              style={{
                fontFamily: FONTE.corpo,
                fontWeight: 500,
                fontSize: vertical ? 32 : 28,
                color: COR.verde,
                marginTop: 8,
              }}
            >
              {cargo}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Frase em destaque ─────────────────────────────────────────────────────────
// Linha 1 branca + linha 2 em Verde Tecnológico, sempre dentro de cartão escuro
// (verde sobre parede clara some). Palavras entram uma a uma.
export const FraseDestaque: React.FC<{
  linha1: string;
  linha2?: string;
  posicao?: "topo" | "base";
  distanciaBase?: number; // px livres abaixo do cartão no 9:16 (subir quando houver legenda de nome)
}> = ({ linha1, linha2, posicao = "base", distanciaBase = 440 }) => {
  const { s, f } = useEntradaSaida();
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  const tam = vertical ? 74 : 72;
  const palavras = [...linha1.split(" ").map((p) => ({ p, l: 1 })), ...(linha2 ?? "").split(" ").filter(Boolean).map((p) => ({ p, l: 2 }))];
  const cartao = interpolate(f, [0, 12], [0, 1], ease);
  const render = (l: number) =>
    palavras.map((w, i) => {
      if (w.l !== l) return null;
      const p = interpolate(f, [4 + i * 4, 16 + i * 4], [0, 1], ease);
      return (
        <span
          key={i}
          style={{
            display: "inline-block",
            marginRight: "0.26em",
            opacity: p,
            transform: `translateY(${(1 - p) * 26}px)`,
            filter: `blur(${(1 - p) * 8}px)`,
          }}
        >
          {w.p}
        </span>
      );
    });
  return (
    <AbsoluteFill
      style={{
        justifyContent: posicao === "base" ? "flex-end" : "flex-start",
        alignItems: "center",
        padding: vertical ? (posicao === "base" ? `0 70px ${distanciaBase}px` : "260px 70px 0") : posicao === "base" ? "0 0 100px" : "90px 0 0",
        opacity: s,
      }}
    >
      <div
        style={{
          background: CARTAO_ESCURO,
          backdropFilter: "blur(14px)",
          borderRadius: 24,
          padding: vertical ? "34px 46px 38px" : "30px 56px 34px",
          transform: `scale(${0.94 + 0.06 * cartao})`,
          opacity: cartao,
          textAlign: "center",
          fontFamily: FONTE.titulo,
          fontWeight: 800,
          fontSize: tam,
          lineHeight: 1.08,
          textTransform: "uppercase",
          maxWidth: vertical ? 940 : 1600,
        }}
      >
        <div style={{ color: COR.texto }}>{render(1)}</div>
        {linha2 && <div style={{ color: COR.verde }}>{render(2)}</div>}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 18 }}>
          <Faixa largura={vertical ? 260 : 240} altura={6} cores={FAIXA_BRASIL} progresso={interpolate(f, [14, 34], [0, 1], ease)} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Número em destaque ────────────────────────────────────────────────────────
// Contador (+1.000 participantes etc.). `valor` sobe de 0 até o número.
export const NumeroDestaque: React.FC<{ valor: number; prefixo?: string; sufixo?: string; legenda: string }> = ({
  valor,
  prefixo = "+",
  sufixo = "",
  legenda,
}) => {
  const { e, s, f } = useEntradaSaida();
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  const n = Math.round(interpolate(f, [4, 40], [0, valor], ease));
  return (
    <AbsoluteFill
      style={{
        justifyContent: vertical ? "flex-end" : "center",
        alignItems: vertical ? "center" : "flex-end",
        padding: vertical ? "0 0 460px" : "0 120px 0 0",
        opacity: s,
      }}
    >
      <div
        style={{
          background: CARTAO_ESCURO,
          backdropFilter: "blur(14px)",
          borderRadius: 24,
          padding: "28px 52px 34px",
          textAlign: "center",
          opacity: e,
          transform: `translateY(${(1 - e) * 30}px)`,
          borderTop: `6px solid ${COR.verde}`,
        }}
      >
        <div style={{ fontFamily: FONTE.titulo, fontWeight: 800, fontSize: vertical ? 150 : 140, color: COR.verde, lineHeight: 1 }}>
          {prefixo}
          {n.toLocaleString("pt-BR")}
          {sufixo}
        </div>
        <div style={{ fontFamily: FONTE.subtitulo, fontWeight: 600, fontSize: 30, letterSpacing: "0.18em", color: COR.texto, textTransform: "uppercase", marginTop: 6 }}>
          {legenda}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Título de seção (tela cheia) ──────────────────────────────────────────────
// Separador entre blocos: número em verde, título e faixa. Usa o fundo da marca.
export const TituloSecao: React.FC<{ numero?: string; titulo: string; subtitulo?: string; tema?: Tema }> = ({
  numero,
  titulo,
  subtitulo,
  tema = "escuro",
}) => {
  const { s, f } = useEntradaSaida(1, 12);
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  const cor = tema === "escuro" ? COR.texto : COR.textoEscuro;
  return (
    <AbsoluteFill style={{ opacity: s }}>
      <Fundo tema={tema} semRede />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 26 }}>
        {numero && (
          <Sobe ini={0}>
            <div style={{ fontFamily: FONTE.titulo, fontWeight: 900, fontSize: vertical ? 200 : 180, color: COR.verde, lineHeight: 0.9 }}>
              {numero}
            </div>
          </Sobe>
        )}
        <Sobe ini={8}>
          <Titulo tamanho={vertical ? 96 : 90} largura={vertical ? 900 : 1500} cor={cor}>
            {titulo}
          </Titulo>
        </Sobe>
        {subtitulo && (
          <Sobe ini={16}>
            <Rotulo cor={tema === "escuro" ? COR.textoSuave : COR.verdeEscuro}>{subtitulo}</Rotulo>
          </Sobe>
        )}
        <Sobe ini={20}>
          <Faixa largura={360} altura={8} progresso={interpolate(f, [20, 46], [0, 1], ease)} />
        </Sobe>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ── Selo da marca (canto) ─────────────────────────────────────────────────────
// Símbolo + "inovahub" pequeno no canto superior durante o vídeo todo.
export const SeloMarca: React.FC<{ tema?: Tema; opacidade?: number }> = ({ tema = "escuro", opacidade = 0.9 }) => {
  const f = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const vertical = height > width;
  const p = spring({ frame: f, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: vertical ? "center" : "flex-end",
        padding: vertical ? "230px 0 0" : "48px 56px 0 0",
        opacity: opacidade * p,
      }}
    >
      <div style={{ filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.45))" }}>
        <LogoAnimada largura={vertical ? 230 : 190} tema={tema} semCidade estatica />
      </div>
    </AbsoluteFill>
  );
};

// ── Logo fixa (assinatura do vídeo inteiro) ──────────────────────────────────
// Símbolo + "inovahub" pequenos, centralizados na parte de baixo do 9:16
// (logo acima da área da legenda das redes). No 16:9 fica no canto inferior direito.
export const LogoFixa: React.FC<{ tema?: Tema; opacidade?: number }> = ({ tema = "escuro", opacidade = 0.95 }) => {
  const f = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const vertical = height > width;
  const p = spring({ frame: f, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: vertical ? "center" : "flex-end",
        padding: vertical ? "0 0 200px" : "0 56px 44px 0",
        opacity: opacidade * p,
        pointerEvents: "none",
      }}
    >
      <div style={{ filter: "drop-shadow(0 4px 16px rgba(0,0,0,0.55))" }}>
        <LogoAnimada largura={vertical ? 190 : 170} tema={tema} semCidade estatica />
      </div>
    </AbsoluteFill>
  );
};
