import { loadFont as loadArchivo } from "@remotion/google-fonts/Archivo";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FILTRO_COR } from "./Viral";

const { fontFamily: archivo } = loadArchivo("normal", { weights: ["800"], subsets: ["latin"] });
const { fontFamily: mono } = loadMono("normal", { weights: ["500"], subsets: ["latin"] });

// Quadro extraído da gravação aos 5,2 s (Guimas encarando a câmera): public/capa-quadro.jpg

export const Capa: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0C1128" }}>
    <AbsoluteFill style={{ transform: "scale(1.08)", transformOrigin: "60% 40%" }}>
      <Img
        src={staticFile("capa-quadro.jpg")}
        style={{ width: "100%", height: "100%", objectFit: "cover", filter: FILTRO_COR }}
      />
    </AbsoluteFill>
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(12,17,40,0.55) 0%, rgba(12,17,40,0) 22%, rgba(12,17,40,0) 48%, rgba(12,17,40,0.85) 64%, rgba(12,17,40,0.96) 100%)",
      }}
    />
    {/* bloco de texto dentro do recorte do grid (y 285 a 1635) */}
    <div style={{ position: "absolute", left: 84, right: 84, top: 1150 }}>
      <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 26, letterSpacing: 9, color: "#8FA9E6" }}>
        IA NA PRÁTICA
      </div>
      <div
        style={{
          width: 64,
          height: 4,
          marginTop: 14,
          marginBottom: 30,
          background: "linear-gradient(90deg,#6F8FF2,#9A7BF0)",
        }}
      />
      <div
        style={{
          fontFamily: archivo,
          fontWeight: 800,
          fontStretch: "92%",
          fontSize: 108,
          lineHeight: 1.02,
          letterSpacing: -1,
          color: "#FFFFFF",
          textTransform: "uppercase",
        }}
      >
        Você passaria
        <br />
        um dia{" "}
        <span
          style={{
            background: "linear-gradient(90deg,#8DB0FF,#B4A3F7)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          sem IA?
        </span>
      </div>
      <div style={{ marginTop: 34, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 44, height: 10, borderRadius: 5, background: "linear-gradient(90deg,#6F8FF2,#9A7BF0)" }} />
        <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 24, color: "#8E97BD" }}>
          a resposta tá no vídeo
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ fontFamily: mono, fontWeight: 500, fontSize: 24, color: "#8E97BD" }}>@aleguimas</div>
      </div>
    </div>
  </AbsoluteFill>
);
