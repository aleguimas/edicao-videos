import { AbsoluteFill, Img, staticFile } from "remotion";
import { FILTRO_COR } from "./componentes/CameraVirtual";
import { Cantos } from "./marca/Cantos";
import { AZUL_GUIMAS, DEGRADE_BARRA, fonteMono, NAVY, textoDegrade, TITULO } from "./marca/fonte";

// Capa do YouTube (1280x720): o Guimas à esquerda apontando para o título, que fica à direita
// sobre navy. Foto: quadro 2733,25 s de video/palestra.mp4 (case Premocil), o mais nítido e de frente.
// O recorte mostra a origem a partir de x=900, y=90, ampliada 1,22x: o Guimas fica mais à esquerda
// e a mão estendida termina antes do degradê do título.
const ZOOM = 1.22;
const ORIGEM_X = 900;
const ORIGEM_Y = 90;

export const Capa: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NAVY, overflow: "hidden" }}>
    <Img
      src={staticFile("capa/foto-capa.png")}
      style={{
        position: "absolute",
        left: -ORIGEM_X * ZOOM,
        top: -ORIGEM_Y * ZOOM,
        width: 1920 * ZOOM,
        height: 1080 * ZOOM,
        filter: FILTRO_COR,
      }}
    />
    {/* navy cobrindo a tela do projetor e dando base ao título */}
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(90deg, rgba(12,17,40,0) 0%, rgba(12,17,40,0) 44%, rgba(12,17,40,0.86) 53%, rgba(12,17,40,0.97) 63%, #0C1128 100%)",
      }}
    />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 60%, rgba(12,17,40,0.75) 100%)" }} />
    <AbsoluteFill
      style={{
        backgroundImage:
          "radial-gradient(circle at 100% 0%, rgba(52,86,178,0.45), transparent 45%), radial-gradient(circle at 100% 100%, rgba(92,66,190,0.5), transparent 50%)",
      }}
    />
    <Cantos margem={30} tamanho={[90, 70]} espessura={4} />

    <div style={{ position: "absolute", left: 620, right: 50, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>
      <div style={{ fontFamily: fonteMono, fontWeight: 500, fontSize: 19, letterSpacing: "6px", color: AZUL_GUIMAS, marginBottom: 14 }}>
        PALESTRA · IA NOS NEGÓCIOS
      </div>
      <div style={{ ...TITULO, fontSize: 46, lineHeight: 1, letterSpacing: "-1px", color: "#FFFFFF", textTransform: "uppercase" }}>Como estruturar um</div>
      <div
        style={{
          ...TITULO,
          fontSize: 200,
          lineHeight: 0.92,
          letterSpacing: "-5px",
          textTransform: "uppercase",
          ...textoDegrade,
          filter: "drop-shadow(0 4px 18px rgba(5,8,25,0.6))",
        }}
      >
        CRM
      </div>
      <div style={{ ...TITULO, fontSize: 66, lineHeight: 1, letterSpacing: "-1.5px", color: "#FFFFFF", textTransform: "uppercase", whiteSpace: "nowrap" }}>
        poderoso com IA
      </div>
      <div style={{ width: 90, height: 6, borderRadius: 3, backgroundImage: DEGRADE_BARRA, marginTop: 22 }} />
    </div>

    <div
      style={{
        position: "absolute",
        right: 62,
        bottom: 46,
        fontFamily: fonteMono,
        fontWeight: 500,
        fontSize: 22,
        letterSpacing: "2px",
        color: "#FFFFFF",
        opacity: 0.9,
      }}
    >
      @aleguimas
    </div>
  </AbsoluteFill>
);
