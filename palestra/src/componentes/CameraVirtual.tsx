import { Video } from "@remotion/media";
import type React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Filtro de cor do padrão @aleguimas (o mesmo do Clipe.tsx de Cuiabá): mais contraste,
// saturação um pouco menor e um toque quente para tirar o azulado da luz fria da sala.
export const FILTRO_COR = "contrast(1.08) saturate(0.9) sepia(0.07) brightness(1.03)";

const W = 1920;
const H = 1080;

export type Trecho = { readonly ini: number; readonly fim: number }; // segundos no arquivo
export type CaminhoCamera = { readonly passo: number; readonly x: readonly number[]; readonly y: readonly number[] };
// chave de animação: [segundo da composição, valor]
export type Chave = readonly [number, number];

type Props = {
  readonly arquivo: string;
  readonly trechos: readonly Trecho[];
  readonly camera: CaminhoCamera;
  // zoom ao longo do tempo (1 = quadro inteiro). Duas chaves quase no mesmo instante = corte seco.
  readonly zoom: readonly Chave[] | ((s: number) => number);
  // onde o palestrante fica na tela (x em px): 960 no centro, ~560 com o painel aberto à direita
  readonly alvoX: readonly Chave[] | ((s: number) => number);
  // altura da tela em que fica o ponto rastreado (entre o rosto e o peito)
  readonly alvoY?: number;
  // punch-ins: [segundo, intensidade] (+0,08 a +0,2), sobe em 3 quadros e volta em 0,7 s
  readonly punches?: readonly Chave[];
};

const valorEm = (chaves: readonly Chave[] | ((s: number) => number), t: number) =>
  typeof chaves === "function"
    ? chaves(t)
    : chaves.length === 1
    ? chaves[0][1]
    : interpolate(
        t,
        chaves.map((c) => c[0]),
        chaves.map((c) => c[1]),
        { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) },
      );

// Câmera virtual sobre a gravação fixa do fundo da sala: segue o palestrante (rastreio com
// Apple Vision), com zoom, enquadramento e punch-ins. Os trechos da gravação entram em
// sequência (emendas sem as pausas) e a voz tem rampa de 3 quadros em cada emenda.
export const CameraVirtual: React.FC<Props> = ({ arquivo, trechos, camera, zoom, alvoX, alvoY = 400, punches = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // em que trecho estamos e qual o tempo correspondente no arquivo
  let inicio = 0;
  let tArquivo = trechos[0].ini;
  for (const tr of trechos) {
    const dur = tr.fim - tr.ini;
    if (t < inicio + dur || tr === trechos[trechos.length - 1]) {
      tArquivo = tr.ini + Math.max(0, t - inicio);
      break;
    }
    inicio += dur;
  }
  const i = Math.min(camera.x.length - 1, tArquivo / camera.passo);
  const a = Math.floor(i);
  const b = Math.min(camera.x.length - 1, a + 1);
  const cx = camera.x[a] + (camera.x[b] - camera.x[a]) * (i - a);
  const cy = camera.y[a] + (camera.y[b] - camera.y[a]) * (i - a);

  const punch = punches.reduce((acc, [s, forca]) => {
    const f = s * fps;
    return (
      acc +
      interpolate(frame, [f - 1, f + 2, f + 0.7 * fps], [0, forca, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    );
  }, 0);
  const z = valorEm(zoom, t) + punch;
  const tx = valorEm(alvoX, t);
  // translação com o canto superior esquerdo como origem, limitada para nunca mostrar borda
  const dx = Math.min(0, Math.max(W - W * z, tx - cx * z));
  const dy = Math.min(0, Math.max(H - H * z, alvoY - cy * z));

  let acumulado = 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0B0B0C" }}>
      <AbsoluteFill
        style={{
          width: W,
          height: H,
          transformOrigin: "0 0",
          translate: `${dx}px ${dy}px`,
          scale: String(z),
          filter: FILTRO_COR,
        }}
      >
        {trechos.map((tr, k) => {
          const from = Math.round(acumulado * fps);
          const dur = Math.round((tr.fim - tr.ini) * fps);
          acumulado += tr.fim - tr.ini;
          return (
            <Sequence key={k} from={from} durationInFrames={dur} premountFor={fps}>
              <Video
                src={staticFile(arquivo)}
                trimBefore={Math.round(tr.ini * fps)}
                volume={(f) =>
                  interpolate(f, [0, 3, dur - 3, dur], [0, 1, 1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                }
                style={{ width: W, height: H }}
              />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
