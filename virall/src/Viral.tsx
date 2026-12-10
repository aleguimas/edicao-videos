import { loadFont } from "@remotion/google-fonts/Inter";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";

const { fontFamily } = loadFont("normal", { weights: ["700"], subsets: ["latin"] });

export const FILTRO_COR = "contrast(1.05) brightness(1) saturate(0.95) sepia(0.04)";

// Quadro do vídeo baixado em que a abertura (outra pessoa + pergunta) vira a cena do meme.
export const CORTE = 78; // 2,6 s
// Trecho do Guimas: começa quando ele vira para a câmera (3,3 s).
const INICIO_GUIMAS = 99;
// -15,5 LUFS a partir dos -14,23 LUFS medidos no original (ganho linear -1,27 dB).
const GANHO = Math.pow(10, -1.27 / 20);

const Abertura: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, CORTE], [1, 1.06]);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <OffthreadVideo
          src={staticFile("guimas.mp4")}
          startFrom={INICIO_GUIMAS}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: FILTRO_COR }}
        />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 400,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily,
          fontWeight: 700,
          fontSize: 70,
          lineHeight: 1.22,
          color: "#111",
          textShadow: "0 0 18px rgba(255,255,255,0.55)",
        }}
      >
        Você passaria um dia
        <br />
        trabalhando sem IA?
      </div>
    </AbsoluteFill>
  );
};

export const Viral: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <Audio src={staticFile("meme.mp4")} volume={GANHO} />
    <Sequence durationInFrames={CORTE}>
      <Abertura />
    </Sequence>
    <Sequence from={CORTE}>
      <OffthreadVideo
        src={staticFile("meme.mp4")}
        startFrom={CORTE}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </Sequence>
  </AbsoluteFill>
);
