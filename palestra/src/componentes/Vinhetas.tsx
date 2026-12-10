import { Video } from "@remotion/media";
import type React from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Cantos } from "../marca/Cantos";
import { AZUL_GUIMAS, CINZA_SUB, DEGRADE_BARRA, fonteMono, fonteTexto, NAVY, textoDegrade, TITULO } from "../marca/fonte";
import { FILTRO_COR } from "./CameraVirtual";

const suave = Easing.bezier(0.16, 1, 0.3, 1);
const useAnim = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const anim = (ini: number, dur = 0.6) =>
    interpolate(frame, [ini * fps, (ini + dur) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suave });
  return { frame, fps, durationInFrames, anim };
};

const Brilhos: React.FC<{ readonly forca?: number }> = ({ forca = 0.55 }) => (
  <AbsoluteFill
    style={{
      backgroundImage: `radial-gradient(circle at 0% 0%, rgba(52,86,178,${forca}), transparent 55%), radial-gradient(circle at 100% 100%, rgba(92,66,190,${forca}), transparent 55%)`,
    }}
  />
);

// Abertura: a sala da palestra desfocada ao fundo com tinta navy, etiqueta do evento,
// título da palestra (branco + degradê), subtítulo e @aleguimas.
export const Abertura: React.FC<{ readonly trimBefore: number }> = ({ trimBefore }) => {
  const { frame, fps, durationInFrames, anim } = useAnim();
  const zoom = interpolate(frame, [0, durationInFrames], [1.18, 1.3]);
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      <AbsoluteFill style={{ scale: String(zoom), filter: `${FILTRO_COR} blur(14px)` }}>
        <Video src={staticFile("video/palestra.mp4")} trimBefore={trimBefore} muted style={{ width: 1920, height: 1080 }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "rgba(12,17,40,0.78)" }} />
      <Brilhos />
      <Cantos margem={56} tamanho={[120, 90]} espessura={4} style={{ opacity: anim(0.1) }} />
      <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 170, paddingRight: 170, gap: 26 }}>
        <div style={{ fontFamily: fonteMono, fontWeight: 500, fontSize: 24, letterSpacing: "9px", color: AZUL_GUIMAS, opacity: anim(0.3) }}>
          PALESTRA · STARTAX DAY · 2026
        </div>
        <div
          style={{
            ...TITULO,
            fontSize: 112,
            lineHeight: 0.98,
            letterSpacing: "-3px",
            textTransform: "uppercase",
            color: "#FFFFFF",
            opacity: anim(0.55),
            translate: `0px ${(1 - anim(0.55)) * 50}px`,
          }}
        >
          IA nos negócios:
        </div>
        <div
          style={{
            ...TITULO,
            fontSize: 74,
            lineHeight: 0.98,
            letterSpacing: "-2px",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            ...textoDegrade,
            opacity: anim(0.9),
            scale: String(0.9 + 0.1 * anim(0.9)),
            transformOrigin: "left center",
          }}
        >
          como estruturar um CRM poderoso
        </div>
        <div style={{ width: 120 * anim(1.3), height: 6, borderRadius: 3, backgroundImage: DEGRADE_BARRA, marginTop: 10 }} />
        <div style={{ fontFamily: fonteTexto, fontWeight: 400, fontSize: 36, color: "#D6DDF5", opacity: anim(1.5), translate: `0px ${(1 - anim(1.5)) * 20}px` }}>
          Dados, IA e o contexto que o cliente espera em cada atendimento
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 170,
          bottom: 120,
          display: "flex",
          alignItems: "baseline",
          gap: 24,
          opacity: anim(2),
        }}
      >
        <div style={{ ...TITULO, fontSize: 52, letterSpacing: "-1px", ...textoDegrade }}>@aleguimas</div>
        <div style={{ fontFamily: fonteMono, fontSize: 22, letterSpacing: "6px", color: CINZA_SUB }}>ALEXANDRE GUIMARÃES</div>
      </div>
      {/* clarão de entrada */}
      <AbsoluteFill
        style={{
          backgroundColor: "#FFFFFF",
          opacity: interpolate(frame, [0, 0.25 * fps], [0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      />
    </AbsoluteFill>
  );
};

// Encerramento: a frase final da palestra e a assinatura @aleguimas.
export const Encerramento: React.FC = () => {
  const { anim } = useAnim();
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      <Brilhos />
      <Cantos margem={56} tamanho={[120, 90]} espessura={4} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 22 }}>
        <div style={{ fontFamily: fonteMono, fontWeight: 500, fontSize: 24, letterSpacing: "9px", color: AZUL_GUIMAS, opacity: anim(0.2) }}>
          OBRIGADO!
        </div>
        <div
          style={{
            ...TITULO,
            fontSize: 74,
            lineHeight: 1.02,
            letterSpacing: "-2px",
            textTransform: "uppercase",
            color: "#FFFFFF",
            textAlign: "center",
            opacity: anim(0.4),
            translate: `0px ${(1 - anim(0.4)) * 40}px`,
          }}
        >
          IA boa não é a que responde mais rápido.
        </div>
        <div
          style={{
            ...TITULO,
            fontSize: 96,
            lineHeight: 1.02,
            letterSpacing: "-3px",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            ...textoDegrade,
            opacity: anim(0.9),
            scale: String(0.88 + 0.12 * anim(0.9)),
          }}
        >
          É a que lembra do cliente.
        </div>
        <div style={{ width: 120 * anim(1.5), height: 6, borderRadius: 3, backgroundImage: DEGRADE_BARRA, marginTop: 30 }} />
        <div style={{ ...TITULO, fontSize: 92, letterSpacing: "-2px", marginTop: 20, ...textoDegrade, opacity: anim(1.9), scale: String(0.9 + 0.1 * anim(1.9)) }}>
          @aleguimas
        </div>
        <div style={{ fontFamily: fonteMono, fontSize: 24, letterSpacing: "7px", color: "#C9D4FF", opacity: anim(2.2) }}>
          ALEXANDRE GUIMARÃES · INOVAÇÃO E AGENTES DE IA
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
