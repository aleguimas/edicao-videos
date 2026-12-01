import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Faixa, Fundo } from "./marca/Fundo";
import { LegendaNome, FraseDestaque, NumeroDestaque, SeloMarca } from "./marca/Letterings";
import { LogoAnimada } from "./marca/LogoAnimada";
import { COR, FAIXA, FONTE, FRASES } from "./marca/marca";
import { carregarFontes } from "./marca/fonte";

carregarFontes();

// Imagem de exemplo no lugar do vídeo (luz quente de evento, como no vídeo institucional).
const CenaExemplo: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 38%, #c9a27c 0%, #8a5a3c 35%, #3a2418 75%, #1a100b 100%)`,
    }}
  >
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center" }}>
      {/* silhueta de pessoa */}
      <div style={{ width: 520, height: 640, position: "relative", opacity: 0.55 }}>
        <div style={{ position: "absolute", left: 160, top: 40, width: 200, height: 240, borderRadius: "50%", background: "#2a1a12" }} />
        <div style={{ position: "absolute", left: 0, top: 290, width: 520, height: 420, borderRadius: "260px 260px 0 0", background: "#2a1a12" }} />
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

// Demonstração das peças sobre o vídeo (12 s).
export const DemoLetterings: React.FC = () => (
  <AbsoluteFill>
    <CenaExemplo />
    <SeloMarca />
    <Sequence from={10} durationInFrames={110}>
      <LegendaNome nome="Nome Sobrenome" cargo="Cargo · InovaHub Jaboatão" />
    </Sequence>
    <Sequence from={130} durationInFrames={110}>
      <FraseDestaque linha1="O futuro de Jaboatão" linha2="não se constrói sozinho" />
    </Sequence>
    <Sequence from={250} durationInFrames={110}>
      <NumeroDestaque valor={1000} legenda="participantes" />
    </Sequence>
  </AbsoluteFill>
);

// ── Prancha-guia (still) ──────────────────────────────────────────────────────
const Amostra: React.FC<{ cor: string; nome: string; uso: string }> = ({ cor, nome, uso }) => (
  <div style={{ width: 160, display: "flex", flexDirection: "column", gap: 10 }}>
    <div style={{ height: 110, borderRadius: 14, background: cor, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)" }} />
    <div style={{ fontFamily: FONTE.subtitulo, fontWeight: 700, fontSize: 17, color: COR.texto, letterSpacing: "0.06em", textTransform: "uppercase" }}>{nome}</div>
    <div style={{ fontFamily: FONTE.corpo, fontSize: 16, color: COR.textoSuave }}>
      {cor.toUpperCase()} · {uso}
    </div>
  </div>
);

export const Guia: React.FC = () => (
  <AbsoluteFill>
    <Fundo semRede />
    <AbsoluteFill style={{ padding: "80px 100px", flexDirection: "row", gap: 90 }}>
      <div style={{ width: 560, display: "flex", flexDirection: "column", gap: 40 }}>
        <LogoAnimada largura={480} estatica />
        <Faixa largura={480} altura={12} />
        <div style={{ fontFamily: FONTE.titulo, fontWeight: 800, fontSize: 52, color: COR.texto, lineHeight: 1.05 }}>
          {FRASES.assinatura}
        </div>
        <div style={{ fontFamily: FONTE.corpo, fontSize: 22, color: COR.textoSuave, lineHeight: 1.5 }}>
          Paleta Brasil · Tecnologia & Inovação. Verde Tecnológico predomina; azuis para confiança, amarelo para energia, roxo e
          pink só em detalhes.
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 34 }}>
        <div style={{ fontFamily: FONTE.subtitulo, fontWeight: 600, fontSize: 22, letterSpacing: "0.22em", color: COR.verde }}>CORES</div>
        <div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
          <Amostra cor={COR.verde} nome="Verde Tecnológico" uso="principal" />
          <Amostra cor={COR.verdeEscuro} nome="Verde Escuro" uso="profundidade" />
          <Amostra cor={COR.azul} nome="Azul Tecnológico" uso="confiança" />
          <Amostra cor={COR.petroleo} nome="Azul Petróleo" uso="fundos" />
          <Amostra cor={COR.amarelo} nome="Amarelo Moderno" uso="energia" />
          <Amostra cor={COR.grafite} nome="Grafite" uso="base escura" />
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {FAIXA.map((c) => (
            <div key={c} style={{ width: 46, height: 46, borderRadius: 10, background: c, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.15)" }} />
          ))}
        </div>
        <div style={{ fontFamily: FONTE.subtitulo, fontWeight: 600, fontSize: 22, letterSpacing: "0.22em", color: COR.verde, marginTop: 10 }}>
          TIPOGRAFIA
        </div>
        <div style={{ display: "flex", gap: 60, color: COR.texto }}>
          <div>
            <div style={{ fontFamily: FONTE.titulo, fontWeight: 800, fontSize: 64 }}>Exo 2</div>
            <div style={{ fontFamily: FONTE.corpo, fontSize: 18, color: COR.textoSuave }}>Títulos · 800</div>
          </div>
          <div>
            <div style={{ fontFamily: FONTE.subtitulo, fontWeight: 600, fontSize: 52, marginTop: 8 }}>Montserrat</div>
            <div style={{ fontFamily: FONTE.corpo, fontSize: 18, color: COR.textoSuave }}>Rótulos · 600 caixa alta</div>
          </div>
          <div>
            <div style={{ fontFamily: FONTE.corpo, fontWeight: 400, fontSize: 52, marginTop: 8 }}>Inter</div>
            <div style={{ fontFamily: FONTE.corpo, fontSize: 18, color: COR.textoSuave }}>Texto · 400/500</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
