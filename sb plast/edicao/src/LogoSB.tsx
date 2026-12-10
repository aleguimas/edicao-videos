import type React from "react";
import { Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// Logo da SB Plast montada em camadas (separadas do PNG oficial em public/midia/logo):
// as "bolinhas de plástico" (resina) voam para o centro, a elipse azul se forma, o anel
// azul-marinho é desenhado em volta, as letras brancas entram e um brilho atravessa a logo.
const k = (f: number, a: number, b: number, e = Easing.bezier(0.16, 1, 0.3, 1)) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });

const camada = (nome: string): React.CSSProperties => ({ position: "absolute", inset: 0, width: "100%", height: "100%" });

export const LogoSB: React.FC<{ readonly tam: number; readonly de?: number; readonly bolinhas?: boolean }> = ({ tam, de = 0, bolinhas = true }) => {
  const f = useCurrentFrame() - de;
  const { fps } = useVideoConfig();

  const elipse = spring({ frame: f - 12, fps, config: { damping: 14, stiffness: 120 } });
  const anel = k(f, 18, 44, Easing.inOut(Easing.cubic));
  const letras = spring({ frame: f - 28, fps, config: { damping: 12, stiffness: 140 } });
  const wipe = k(f, 28, 42);
  const brilho = interpolate(f, [46, 72], [-0.4, 1.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const respira = 1 + Math.sin(Math.max(0, f - 60) / 22) * 0.008;

  return (
    <div style={{ position: "relative", width: tam, height: tam, scale: String(respira) }}>
      {bolinhas &&
        Array.from({ length: 46 }, (_, i) => {
          const ang = random(`a${i}`) * Math.PI * 2;
          const dist = (0.9 + random(`d${i}`) * 1.4) * tam;
          const atraso = random(`t${i}`) * 8;
          const p = k(f, atraso, atraso + 16, Easing.in(Easing.cubic));
          const r = (6 + random(`r${i}`) * 10) * (tam / 500);
          const azul = random(`c${i}`) > 0.55;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: tam / 2 + Math.cos(ang) * dist * (1 - p) - r,
                top: tam / 2 + Math.sin(ang) * dist * 0.6 * (1 - p) - r,
                width: r * 2,
                height: r * 2,
                borderRadius: "50%",
                background: azul ? "radial-gradient(circle at 35% 35%, #BFE4FF, #0197FE)" : "radial-gradient(circle at 35% 35%, #FFFFFF, #C9D6E8)",
                opacity: f < atraso ? 0 : 1 - k(f, atraso + 13, atraso + 18),
                boxShadow: "0 2px 8px rgba(0,0,0,0.35)",
              }}
            />
          );
        })}
      {/* clarão quando as bolinhas se juntam */}
      <div
        style={{
          position: "absolute",
          left: "10%",
          right: "10%",
          top: "25%",
          bottom: "25%",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(190,230,255,0.95), rgba(1,151,254,0) 70%)",
          opacity: interpolate(f, [14, 19, 34], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          filter: "blur(10px)",
        }}
      />
      <Img
        src={staticFile("midia/logo/azul.png")}
        style={{ ...camada("azul"), opacity: k(f, 12, 18), scale: `${0.25 + 0.75 * elipse} ${0.1 + 0.9 * elipse}`, rotate: `${(1 - elipse) * -14}deg` }}
      />
      <Img
        src={staticFile("midia/logo/anel.png")}
        style={{
          ...camada("anel"),
          WebkitMaskImage: `conic-gradient(from 200deg, #000 ${anel * 360}deg, transparent ${anel * 360 + 0.5}deg)`,
          maskImage: `conic-gradient(from 200deg, #000 ${anel * 360}deg, transparent ${anel * 360 + 0.5}deg)`,
          opacity: anel > 0 ? 1 : 0,
        }}
      />
      <Img
        src={staticFile("midia/logo/branco.png")}
        style={{
          ...camada("branco"),
          clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`,
          scale: String(1.18 - 0.18 * letras),
          translate: `0 ${(1 - letras) * -18}px`,
          filter: `blur(${(1 - wipe) * 6}px)`,
        }}
      />
      {/* brilho diagonal recortado pela própria logo */}
      <div
        style={{
          ...camada("brilho"),
          WebkitMaskImage: `url(${staticFile("midia/logo/logo-completa.png")})`,
          maskImage: `url(${staticFile("midia/logo/logo-completa.png")})`,
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          background: `linear-gradient(110deg, transparent ${(brilho - 0.18) * 100}%, rgba(255,255,255,0.85) ${brilho * 100}%, transparent ${(brilho + 0.18) * 100}%)`,
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
};
