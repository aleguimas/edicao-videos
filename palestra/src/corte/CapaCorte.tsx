import { AbsoluteFill, Img, staticFile } from "remotion";
import { FILTRO_COR } from "../componentes/CameraVirtual";
import { Cantos } from "../marca/Cantos";
import { DEGRADE_BARRA, fonteMono, NAVY, textoDegrade, TITULO } from "../marca/fonte";
import type { DadosCorte } from "./tipos";

// Capa do corte (1080x1920) no padrão @aleguimas: o Guimas em cima (quadro da própria gravação
// 16:9, ampliado em volta dele) e o gancho do corte em tipografia grande embaixo, com a palavra
// riscada em lilás e a palavra em degradê, dentro do recorte 3:4 do grid (y ≈ 240–1680).
const caber = (texto: string, max: number, fator = 0.62, largura = 920) => (texto ? Math.min(max, largura / (texto.length * fator)) : max);

export const CapaCorte: React.FC<{ readonly dados: DadosCorte }> = ({ dados }) => {
  const { etiqueta, topo, riscada, destaque, fim, foco = { x: 960, y: 300, zoom: 2.2 } } = dados.capa;
  const k = foco.zoom; // px da capa por px da gravação
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, overflow: "hidden" }}>
      <Img
        src={staticFile(`cortes/capa-corte${dados.id}.png`)}
        style={{
          position: "absolute",
          left: 540 - foco.x * k,
          top: 600 - foco.y * k,
          width: 1920 * k,
          height: 1080 * k,
          maxWidth: "none",
          filter: FILTRO_COR,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 0% 0%, rgba(52,86,178,0.55), transparent 50%), radial-gradient(circle at 100% 100%, rgba(92,66,190,0.6), transparent 55%), linear-gradient(180deg, rgba(12,17,40,0.55) 0%, rgba(12,17,40,0.05) 18%, rgba(12,17,40,0.15) 38%, rgba(12,17,40,0.88) 54%, #0C1128 70%)",
        }}
      />
      <Cantos margem={56} />
      <div style={{ position: "absolute", top: 112, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ fontFamily: fonteMono, fontWeight: 500, fontSize: 30, letterSpacing: "9px", color: "#C9D4FF", textShadow: "0 2px 12px rgba(5,8,25,0.9)" }}>
          {etiqueta}
        </div>
        <div style={{ width: 64, height: 5, borderRadius: 3, backgroundImage: DEGRADE_BARRA }} />
      </div>

      <div
        style={{
          position: "absolute",
          top: 960,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          ...TITULO,
          textTransform: "uppercase",
          letterSpacing: "-3px",
          lineHeight: 0.95,
          whiteSpace: "nowrap",
        }}
      >
        <div style={{ fontFamily: fonteMono, fontWeight: 500, fontSize: caber(topo, 44, 0.8), letterSpacing: "8px", color: "#FFFFFF", marginBottom: 20 }}>{topo}</div>
        <div style={{ position: "relative", fontSize: caber(riscada, 180), color: "#6C779F" }}>
          {riscada}
          <div style={{ position: "absolute", left: -12, right: -12, top: "48%", height: 16, borderRadius: 8, backgroundColor: "#9A7BF0" }} />
        </div>
        <div style={{ fontSize: caber(destaque, 240), ...textoDegrade }}>{destaque}</div>
        {fim ? <div style={{ fontSize: caber(fim, 120), color: "#FFFFFF", marginTop: 4 }}>{fim}</div> : null}
      </div>

      <div style={{ position: "absolute", right: 92, bottom: 84, fontFamily: fonteMono, fontWeight: 500, fontSize: 28, letterSpacing: "2px", color: "#8E97BD" }}>
        @aleguimas
      </div>
    </AbsoluteFill>
  );
};
