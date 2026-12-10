import type React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  type InteractivitySchema,
} from "remotion";
import { Cantos } from "../marca/Cantos";
import { AZUL_GUIMAS, CANTO_SUP, DEGRADE_BARRA, fonteMono, NAVY_VIDRO, textoDegrade, TITULO } from "../marca/fonte";

const suave = Easing.bezier(0.16, 1, 0.3, 1);
const useAnim = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const anim = (ini: number, dur = 0.4) =>
    interpolate(frame, [ini * fps, (ini + dur) * fps], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: suave,
    });
  const saida = interpolate(frame, [durationInFrames - 0.3 * fps, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  return { frame, fps, anim, saida };
};

// Molduras de canto + @aleguimas durante todo o vídeo, e um leve escurecimento nas bordas
// para os textos lerem bem sobre a sala clara.
export const Assinatura: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(5,8,25,0.45) 0%, transparent 18%, transparent 70%, rgba(5,8,25,0.55) 100%)",
      }}
    />
    <Cantos margem={36} tamanho={[90, 70]} style={{ filter: "drop-shadow(0 2px 6px rgba(5,8,25,0.6))" }} />
    <div
      style={{
        position: "absolute",
        right: 66,
        bottom: 56,
        fontFamily: fonteMono,
        fontWeight: 500,
        fontSize: 22,
        letterSpacing: "2px",
        color: "#FFFFFF",
        opacity: 0.85,
        textShadow: "0 2px 10px rgba(5,8,25,0.8)",
      }}
    >
      @aleguimas
    </div>
  </AbsoluteFill>
);

// Capítulo da palestra no canto superior esquerdo: quem chega no meio sabe onde está.
const CapituloInner: React.FC<{ readonly numero: string; readonly titulo: string; readonly style?: React.CSSProperties }> = ({ numero, titulo, style }) => {
  const { anim, saida } = useAnim();
  const p = anim(0, 0.5);
  return (
    <Interactive.Div
      style={{
        position: "absolute",
        left: 70,
        top: 62,
        display: "flex",
        alignItems: "center",
        gap: 16,
        opacity: p * (1 - saida),
        translate: `${(1 - p) * -40}px 0px`,
        ...style,
      }}
    >
      <div style={{ width: 5, height: 44, borderRadius: 3, backgroundImage: DEGRADE_BARRA }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 4, textShadow: "0 2px 12px rgba(5,8,25,0.85)" }}>
        <div style={{ fontFamily: fonteMono, fontWeight: 500, fontSize: 17, letterSpacing: "5px", color: "#C9D4FF" }}>
          CAPÍTULO {numero}
        </div>
        <div style={{ ...TITULO, fontSize: 30, color: "#FFFFFF", letterSpacing: "-0.5px", textTransform: "uppercase" }}>
          {titulo}
        </div>
      </div>
    </Interactive.Div>
  );
};

const schemaCapitulo = {
    numero: { type: "text-content", default: "01", description: "Número" },
    titulo: { type: "text-content", default: "", description: "Título do capítulo" },
  } as const satisfies InteractivitySchema;

export const Capitulo = Interactive.withSchema({
  Component: CapituloInner,
  componentName: "<Capitulo>",
  schema: schemaCapitulo,
  wrapInSequence: true,
});

// Tarja de nome (16:9): cartão navy no canto inferior esquerdo.
const TarjaInner: React.FC<{ readonly nome: string; readonly cargo: string; readonly style?: React.CSSProperties }> = ({ nome, cargo, style }) => {
  const { anim, saida } = useAnim();
  return (
    <Interactive.Div
      style={{
        position: "absolute",
        left: 80,
        bottom: 110,
        opacity: anim(0) * (1 - saida),
        translate: `${(1 - anim(0)) * -60 - saida * 60}px 0px`,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          padding: "20px 30px 22px",
          borderRadius: 16,
          backgroundColor: NAVY_VIDRO,
          border: "1.5px solid rgba(143,169,230,0.3)",
          boxShadow: "0 18px 50px rgba(5,8,25,0.5)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -9,
            top: -9,
            width: 48,
            height: 36,
            borderTop: `4px solid ${CANTO_SUP}`,
            borderLeft: `4px solid ${CANTO_SUP}`,
          }}
        />
        <div style={{ width: 56 * anim(0.1), height: 5, borderRadius: 3, backgroundImage: DEGRADE_BARRA }} />
        <div style={{ ...TITULO, fontSize: 46, color: "#FFFFFF", letterSpacing: "-1px", opacity: anim(0.12), translate: `${(1 - anim(0.12)) * -30}px 0px` }}>
          {nome}
        </div>
        <div
          style={{
            fontFamily: fonteMono,
            fontWeight: 500,
            fontSize: 19,
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: AZUL_GUIMAS,
            opacity: anim(0.25),
            translate: `${(1 - anim(0.25)) * -30}px 0px`,
          }}
        >
          {cargo}
        </div>
      </div>
    </Interactive.Div>
  );
};

const schemaTarja = {
    nome: { type: "text-content", default: "Alexandre Guimarães", description: "Nome" },
    cargo: { type: "text-content", default: "", description: "Cargo" },
  } as const satisfies InteractivitySchema;

export const Tarja = Interactive.withSchema({
  Component: TarjaInner,
  componentName: "<Tarja>",
  schema: schemaTarja,
  wrapInSequence: true,
});

// Fala estratégica: as palavras do Guimas em cartão navy, entrando no tempo da fala.
// Linha 1 branca (contexto) e linha 2 em degradê com batida (a frase de impacto).
type FalaProps = {
  readonly linha1: string;
  readonly linha2: string;
  readonly atrasoLinha2: number; // s depois do início, quando a linha 2 é dita
  readonly tamanho: number;
  readonly style?: React.CSSProperties;
  readonly esquerda?: boolean; // true: alinhado à esquerda (quando o painel do slide está aberto)
};

const FalaInner: React.FC<FalaProps> = ({ linha1, linha2, atrasoLinha2, tamanho, esquerda = false, style }) => {
  const { frame, fps, anim, saida } = useAnim();
  const entrada = anim(0, 0.35);
  const larguraMax = esquerda ? 820 : 1500;
  const caber = (texto: string, t: number) => Math.min(t, larguraMax / (texto.length * 0.6));

  const palavra = (texto: string, ini: number, degrade: boolean, chave: string) => {
    const p = interpolate(frame, [ini, ini + 0.3 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suave });
    const batida = degrade
      ? interpolate(frame, [ini, ini + 0.1 * fps, ini + 0.32 * fps], [0.7, 1.1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 1;
    return (
      <span
        key={chave}
        style={{
          display: "inline-block",
          color: "#FFFFFF",
          ...(degrade ? textoDegrade : {}),
          opacity: p,
          translate: `0px ${(1 - p) * 30}px`,
          filter: `blur(${(1 - p) * 8}px)`,
          scale: String(batida),
        }}
      >
        {texto}
      </span>
    );
  };
  const linha = (texto: string, ini: number, t: number, degrade: boolean, chave: string) => (
    <div style={{ fontSize: caber(texto, t), display: "flex", gap: "0.22em", justifyContent: esquerda ? "flex-start" : "center" }}>
      {texto.split(" ").map((p, k) => palavra(p, ini + k * 0.06 * fps, degrade, `${chave}-${k}`))}
    </div>
  );

  return (
    <Interactive.Div
      style={{
        position: "absolute",
        left: esquerda ? 80 : 0,
        right: esquerda ? undefined : 0,
        bottom: 120,
        display: "flex",
        justifyContent: "center",
        opacity: entrada * (1 - saida),
        scale: String((0.9 + 0.1 * entrada) * (1 + saida * 0.05)),
        translate: `0px ${(1 - entrada) * 40 - saida * 24}px`,
        filter: `blur(${saida * 8}px)`,
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          padding: "26px 40px 30px",
          borderRadius: 22,
          backgroundColor: NAVY_VIDRO,
          border: "1.5px solid rgba(143,169,230,0.35)",
          boxShadow: "0 24px 70px rgba(5,8,25,0.55)",
          display: "flex",
          flexDirection: "column",
          alignItems: esquerda ? "flex-start" : "center",
          gap: 8,
          ...TITULO,
          lineHeight: 1.02,
          textTransform: "uppercase",
          letterSpacing: "-1px",
          whiteSpace: "nowrap",
        }}
      >
        <Cantos margem={-12} tamanho={[60, 44]} espessura={4} />
        <div style={{ width: 64 * entrada, height: 5, borderRadius: 3, backgroundImage: DEGRADE_BARRA, marginBottom: 6 }} />
        {linha1 ? linha(linha1, 0.08 * fps, tamanho * 0.72, false, "l1") : null}
        {linha2 ? linha(linha2, Math.max(0.1 * fps, atrasoLinha2 * fps), tamanho, true, "l2") : null}
      </div>
    </Interactive.Div>
  );
};

const schemaFala = {
    linha1: { type: "text-content", default: "", description: "Linha 1 (branca)" },
    linha2: { type: "text-content", default: "", description: "Linha 2 (degradê)" },
    atrasoLinha2: { type: "number", default: 0.5, min: 0, max: 10, step: 0.05, hiddenFromList: false, description: "Atraso da linha 2 (s)" },
    tamanho: { type: "number", default: 84, min: 30, max: 200, hiddenFromList: false, description: "Tamanho da linha 2" },
    esquerda: { type: "boolean", default: false, description: "Alinhar à esquerda" },
  } as const satisfies InteractivitySchema;

export const Fala = Interactive.withSchema({
  Component: FalaInner,
  componentName: "<Fala>",
  schema: schemaFala,
  wrapInSequence: true,
});
