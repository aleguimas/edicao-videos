import { AbsoluteFill, Img, staticFile } from "remotion";
import { AZUL, AZUL_CLARO, FILTRO_COR, NAVY_ESCURO, TITULO, VERDE, VERDE_CLARO, fonteMono } from "./fonte";

// Capa do YouTube (1280x720): Vitor e Guimas no estoque da fábrica, logos das duas marcas no
// topo e o título do vídeo embaixo (azul SB na fábrica, verde Simplí no CRM).
export const CapaSBPlast = () => (
  <AbsoluteFill style={{ background: NAVY_ESCURO }}>
    <Img src={staticFile("midia/capa/q-645.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: FILTRO_COR, transform: "scale(1.12)", transformOrigin: "50% 20%" }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(9,30,56,0.55) 0%, rgba(9,30,56,0) 22%, rgba(9,30,56,0) 42%, rgba(9,30,56,0.88) 66%, ${NAVY_ESCURO} 100%)` }} />
    <div style={{ position: "absolute", top: 26, left: 34, display: "flex", alignItems: "center", gap: 22, background: "rgba(9,30,56,0.82)", border: "2px solid rgba(255,255,255,0.18)", borderRadius: 20, padding: "12px 26px" }}>
      {/* logo-completa.png tem margem: área visível 47,142 → 449,366 em 500x500 */}
      <div style={{ width: 402 * 0.38, height: 224 * 0.38, overflow: "hidden", position: "relative" }}>
        <Img src={staticFile("midia/logo/logo-completa.png")} style={{ position: "absolute", width: 500 * 0.38, left: -47 * 0.38, top: -142 * 0.38 }} />
      </div>
      <div style={{ ...TITULO, fontSize: 40, color: "white" }}>+</div>
      <Img src={staticFile("midia/logo-simpli-crm.png")} style={{ height: 54 }} />
    </div>
    <div style={{ position: "absolute", left: 40, right: 40, bottom: 34 }}>
      <div style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: "white", marginBottom: 6 }}>NOVO CLIENTE SIMPLÍ CRM</div>
      <div style={{ ...TITULO, fontSize: 92, lineHeight: 0.98, letterSpacing: -1, color: "white", textShadow: "0 4px 18px rgba(0,0,0,0.5)" }}>
        33 ANOS DE{" "}
        <span style={{ background: `linear-gradient(90deg, ${AZUL}, ${AZUL_CLARO})`, WebkitBackgroundClip: "text", color: "transparent" }}>FÁBRICA</span>
      </div>
      <div style={{ ...TITULO, fontSize: 64, lineHeight: 1.05, color: "white", marginTop: 6 }}>
        AGORA COM{" "}
        <span style={{ background: `linear-gradient(90deg, ${VERDE}, ${VERDE_CLARO})`, WebkitBackgroundClip: "text", color: "transparent" }}>IA NO COMERCIAL</span>
      </div>
    </div>
  </AbsoluteFill>
);
