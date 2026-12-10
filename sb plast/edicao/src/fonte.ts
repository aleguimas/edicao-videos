import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { continueRender, delayRender, staticFile } from "remotion";

// Identidade misturada: SB Plast (azul-marinho #0f2c59, azul da logo #0197FE) na parte da fábrica
// e Simplí (verde #3CE01E sobre quase preto) na parte do CRM. Títulos em Montserrat 900 e
// etiquetas em JetBrains Mono, como nos vídeos da Simplí.
const { fontFamily: montserrat } = loadMontserrat("normal", { weights: ["500", "600", "700", "800", "900"], subsets: ["latin", "latin-ext"] });

if (typeof document !== "undefined") {
  const espera = delayRender("Carregando JetBrains Mono");
  const face = new FontFace("JetBrains Mono", `url(${staticFile("fontes/jetbrainsmono-latin.woff2")}) format("woff2")`, { weight: "100 800" });
  document.fonts.add(face);
  face
    .load()
    .then(() => continueRender(espera))
    .catch((e) => {
      console.error(e);
      continueRender(espera);
    });
}

export const fontFamily = montserrat;
export const fonteMono = "JetBrains Mono";
export const TITULO: React.CSSProperties = { fontFamily: montserrat, fontWeight: 900 };

// SB Plast
export const NAVY = "#0F2C59";
export const NAVY_ESCURO = "#091E38";
export const AZUL = "#0197FE";
export const AZUL_CLARO = "#7CC8FF";
// Simplí
export const VERDE = "#3CE01E";
export const VERDE_CLARO = "#9DF57F";
export const PRETO = "#0B0B0C";

export type Tema = "sb" | "simpli";
export const COR: Record<Tema, { forte: string; claro: string; fundo: string; degrade: string }> = {
  sb: { forte: AZUL, claro: AZUL_CLARO, fundo: "rgba(9,30,56,0.9)", degrade: `linear-gradient(90deg, ${AZUL}, ${AZUL_CLARO})` },
  simpli: { forte: VERDE, claro: VERDE_CLARO, fundo: "rgba(11,11,12,0.9)", degrade: `linear-gradient(90deg, ${VERDE}, ${VERDE_CLARO})` },
};

// texto em degradê (o padding estende a caixa para os acentos não sumirem)
export const degrade = (t: Tema): React.CSSProperties => ({
  backgroundImage: COR[t].degrade,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  padding: "0.2em 0.06em 0.06em",
  margin: "-0.2em -0.06em -0.06em",
});

// cor igual em todos os clipes (originais HDR já convertidos para SDR com tonemap mobius)
export const FILTRO_COR = "contrast(1.06) brightness(1) saturate(0.95) sepia(0.04)";
