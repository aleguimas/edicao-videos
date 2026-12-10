import type React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { fontFamily, fonteMono, FUNDO, textoDegrade, TITULO, VERDE } from "../fonte";
import { CaixaPopup, POPUP } from "./Telas";

// capa (thumbnail do YouTube) do vídeo do módulo de Prospecção, no desenho da capa do Simplí CRM
export const CapaProspeccao: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: FUNDO }}>
    <Img src={staticFile("midia/ana-verde-2.0.jpg")} style={{ position: "absolute", right: -110, top: -60, height: 1340, width: 1000, objectFit: "cover", objectPosition: "top", WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 30%)", maskImage: "linear-gradient(90deg, transparent 0%, black 30%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(11,11,12,1) 0%, rgba(11,11,12,0.9) 46%, rgba(11,11,12,0.4) 58%, transparent 70%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 18% 60%, rgba(60,224,30,0.16), transparent 45%)" }} />
    <Img src={staticFile("midia/logo-simpli-crm-escuro.png")} style={{ position: "absolute", left: 100, top: 74, width: 430 }} />
    <div style={{ position: "absolute", left: 100, top: 228, ...TITULO, lineHeight: 1.08, whiteSpace: "nowrap", filter: "drop-shadow(0 6px 22px rgba(0,0,0,0.8))" }}>
      <div style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 36, letterSpacing: 6, color: VERDE, marginBottom: 26 }}>QUEM VISITA O SEU SITE</div>
      <div style={{ fontSize: 150, letterSpacing: -5, color: "white" }}>VIRA</div>
      <div style={{ fontSize: 150, letterSpacing: -5, color: "white" }}>LEAD NO</div>
      <div style={{ fontSize: 150, letterSpacing: -5, marginTop: 6, ...textoDegrade }}>FUNIL</div>
    </div>
    <div style={{ position: "absolute", left: 100, top: 880, fontFamily, fontWeight: 800, fontSize: 44, color: "white", lineHeight: 1.1 }}>
      Módulo de <span style={{ color: VERDE }}>Prospecção</span>
      <div style={{ fontWeight: 600, fontSize: 30, color: "#C9CCC9", marginTop: 10 }}>popups, formulários e métricas</div>
    </div>
    <div style={{ position: "absolute", left: 960, top: 520, transform: "rotate(-3deg)", borderRadius: 18, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.65), 0 0 0 4px rgba(60,224,30,0.55)" }}>
      <CaixaPopup p={POPUP} largura={500} fonte={15} />
    </div>
  </AbsoluteFill>
);
