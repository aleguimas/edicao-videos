import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LOGO, Tema } from "./marca";

// Logo do InovaHub montada em partes: a árvore cresce de baixo para cima (raízes no
// território, ramos tecnológicos), "inova" é revelado, "hub" entra com mola e "Jaboatão" sobe.
// `largura` = largura do conteúdo visível da logo na tela, em px.
type Recorte = { x0: number; x1: number; y0: number; y1: number };

const Parte: React.FC<{
  r: Recorte;
  caixa: Recorte;
  escala: number;
  tema: Tema;
  estilo?: React.CSSProperties;
  clip?: string;
}> = ({ r, caixa, escala, tema, estilo, clip }) => (
  <div
    style={{
      position: "absolute",
      left: (r.x0 - caixa.x0) * escala,
      top: (r.y0 - caixa.y0) * escala,
      width: (r.x1 - r.x0) * escala,
      height: (r.y1 - r.y0) * escala,
      overflow: "hidden",
      clipPath: clip,
      ...estilo,
    }}
  >
    <Img
      src={staticFile(`marca/inovahub-${tema}.png`)}
      style={{
        position: "absolute",
        left: -r.x0 * escala,
        top: -r.y0 * escala,
        width: LOGO.largura * escala,
        height: LOGO.altura * escala,
        maxWidth: "none",
      }}
    />
  </div>
);

export const LogoAnimada: React.FC<{
  largura: number;
  tema?: Tema;
  atraso?: number;
  estatica?: boolean;
  semCidade?: boolean; // esconde "Jaboatão"
  soSimbolo?: boolean;
}> = ({ largura, tema = "escuro", atraso = 0, estatica = false, semCidade = false, soSimbolo = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = estatica ? 1000 : frame - atraso;
  const caixa = soSimbolo ? LOGO.simbolo : semCidade ? LOGO.semCidade : LOGO.conteudo;
  const escala = largura / (caixa.x1 - caixa.x0);
  const altura = (caixa.y1 - caixa.y0) * escala;

  const ease = { easing: Easing.bezier(0.22, 1, 0.36, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const cresce = interpolate(f, [0, 30], [0, 1], ease);
  const ramos = spring({ frame: f - 6, fps, config: { damping: 13, stiffness: 110 } });
  const inova = interpolate(f, [22, 44], [0, 1], ease);
  const hub = spring({ frame: f - 34, fps, config: { damping: 11, stiffness: 160 } });
  const cidade = interpolate(f, [46, 64], [0, 1], ease);
  const brilho = interpolate(f, [8, 30, 60], [0, 1, 0.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const s = LOGO.simbolo;
  return (
    <div style={{ position: "relative", width: largura, height: altura }}>
      {/* halo verde atrás da árvore */}
      <div
        style={{
          position: "absolute",
          left: (s.x0 - caixa.x0) * escala - 60 * escala,
          top: (s.y0 - caixa.y0) * escala - 40 * escala,
          width: (s.x1 - s.x0 + 120) * escala,
          height: (s.y1 - s.y0 + 80) * escala,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${tema === "escuro" ? "rgba(0,210,106,0.35)" : "rgba(0,210,106,0.18)"} 0%, transparent 65%)`,
          opacity: brilho,
          filter: `blur(${40 * escala}px)`,
        }}
      />
      <Parte
        r={s}
        caixa={caixa}
        escala={escala}
        tema={tema}
        clip={`inset(${(1 - cresce) * 100}% 0 0 0)`}
        estilo={{
          transform: `scale(${0.85 + 0.15 * ramos})`,
          transformOrigin: "50% 100%",
        }}
      />
      {!soSimbolo && (
        <>
          <Parte
            r={LOGO.inova}
            caixa={caixa}
            escala={escala}
            tema={tema}
            clip={`inset(0 ${(1 - inova) * 100}% 0 0)`}
            estilo={{ transform: `translateX(${(1 - inova) * -24 * escala}px)` }}
          />
          <Parte
            r={LOGO.hub}
            caixa={caixa}
            escala={escala}
            tema={tema}
            estilo={{ opacity: Math.min(1, hub * 1.5), transform: `scale(${0.6 + 0.4 * hub})`, transformOrigin: "0% 80%" }}
          />
          {!semCidade && (
            <Parte
              r={LOGO.jaboatao}
              caixa={caixa}
              escala={escala}
              tema={tema}
              estilo={{ opacity: cidade, transform: `translateY(${(1 - cidade) * 16 * escala}px)` }}
            />
          )}
        </>
      )}
    </div>
  );
};

// Proporção altura/largura da logo (útil para posicionar).
export const proporcaoLogo = (semCidade = false) => {
  const c = semCidade ? LOGO.semCidade : LOGO.conteudo;
  return (c.y1 - c.y0) / (c.x1 - c.x0);
};

