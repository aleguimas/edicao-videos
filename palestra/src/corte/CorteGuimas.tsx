import { Audio, Video } from "@remotion/media";
import type React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CAMERA_PALESTRA } from "../camera/camera-palestra";
import { FILTRO_COR } from "../componentes/CameraVirtual";
import { ORIGEM } from "../dados/trechos";
import { AssinaturaVertical } from "./AssinaturaVertical";
import { BarraProgresso, ChamadaFinal, TituloFixo } from "./Elementos";
import { Flash } from "./Flash";
import { Gancho } from "./Gancho";
import { PalavrasCineticas } from "./PalavrasCineticas";
import type { DadosCorte } from "./tipos";

const FPS = 30;
export const CHAMADA = 75; // frames da chamada final
const ZOOM_BASE = 1.18; // sobre o quadro inteiro na altura (a câmera da sala está longe: acima de ~1,3 a imagem fica mole)
const ALVO_Y = 640; // altura da tela em que fica o ponto rastreado (rosto/peito)

export const duracaoFala = (c: DadosCorte) => c.trechos.reduce((s, [a, b]) => s + b - a, 0);
export const framesVideo = (c: DadosCorte) => Math.round(duracaoFala(c) * FPS);

// segundo do ORIGINAL → segundo no corte (os trechos entram na ordem do roteiro)
const noCorte = (c: DadosCorte, t: number) => {
  let off = 0;
  for (const [a, b] of c.trechos) {
    if (t >= a - 0.05 && t <= b + 0.05) return off + Math.min(Math.max(t - a, 0), b - a);
    off += b - a;
  }
  throw new Error(`corte ${c.id}: ${t} fora dos trechos`);
};
const quadro = (c: DadosCorte, t: number) => Math.round(noCorte(c, t) * FPS);

// segundo no corte → segundo no arquivo palestra.mp4 (para a câmera)
const noArquivo = (c: DadosCorte, s: number) => {
  let off = 0;
  for (const [a, b] of c.trechos) {
    if (s < off + (b - a)) return a + (s - off) - ORIGEM;
    off += b - a;
  }
  const [, b] = c.trechos[c.trechos.length - 1];
  return b - ORIGEM;
};

const camera = (s: number) => {
  const i = Math.min(CAMERA_PALESTRA.x.length - 1, Math.max(0, s / CAMERA_PALESTRA.passo));
  const a = Math.floor(i);
  const b = Math.min(CAMERA_PALESTRA.x.length - 1, a + 1);
  return {
    x: CAMERA_PALESTRA.x[a] + (CAMERA_PALESTRA.x[b] - CAMERA_PALESTRA.x[a]) * (i - a),
    y: CAMERA_PALESTRA.y[a] + (CAMERA_PALESTRA.y[b] - CAMERA_PALESTRA.y[a]) * (i - a),
  };
};

// Câmera virtual 9:16 sobre a gravação 16:9: o quadro é ampliado pela altura (1080 → 1920)
// e a janela de 1080 px segue o Guimas; abre afastando (1,45 → 1,18) e "bate" nos punch-ins.
const VideoVertical: React.FC<{ readonly c: DadosCorte; readonly punches: readonly (readonly [number, number])[] }> = ({ c, punches }) => {
  const frame = useCurrentFrame();
  const s = frame / FPS;
  const { x, y } = camera(noArquivo(c, s));
  const abertura = interpolate(frame, [0, 1.2 * FPS], [0.27, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const punch = punches.reduce(
    (acc, [pf, k]) => acc + interpolate(frame, [pf - 2, pf + 3, pf + 0.7 * FPS], [0, k, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    0,
  );
  const z = ZOOM_BASE + abertura + punch;
  const S = (1920 / 1080) * z;
  const dx = Math.min(0, Math.max(1080 - 1920 * S, 540 - x * S));
  const topo = Math.min(1080 - 1920 / S, Math.max(0, y - ALVO_Y / S));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Video
        src={staticFile(`cortes/corte${c.id}.mp4`)}
        style={{ position: "absolute", left: dx, top: -topo * S, width: 1920 * S, height: 1080 * S, maxWidth: "none", filter: FILTRO_COR }}
      />
      {/* topo e base levemente escurecidos para título e palavras */}
      <AbsoluteFill
        style={{ background: "linear-gradient(180deg, rgba(12,17,40,0.55) 0%, transparent 20%, transparent 50%, rgba(12,17,40,0.55) 100%)" }}
      />
    </AbsoluteFill>
  );
};

export const CorteGuimas: React.FC<{ readonly dados: DadosCorte }> = ({ dados: c }) => {
  const VIDEO = framesVideo(c);
  const g = c.gancho;
  const gq = {
    emTopo: quadro(c, g.emTopo),
    emRiscada: quadro(c, g.emRiscada),
    emDestaque: quadro(c, g.emDestaque),
    emFim: quadro(c, g.emFim),
  };
  const fimTrecho1 = Math.round((c.trechos[0][1] - c.trechos[0][0]) * FPS);
  const GANCHO = Math.max(Math.min(fimTrecho1, gq.emFim + 60), gq.emDestaque + 50, g.fim ? gq.emFim + 40 : 0, 110);

  const palavras = c.palavras.map((p) => {
    const from = Math.max(GANCHO + 4, quadro(c, p.em1) - 5);
    return { ...p, from, atraso: Math.max(0, (quadro(c, p.em2) - from) / FPS) };
  });
  const comDuracao = palavras.map((p, i) => {
    const prox = i + 1 < palavras.length ? palavras[i + 1].from : VIDEO;
    return { ...p, dur: Math.max(30, Math.min(prox - 2, p.from + 5.5 * FPS, VIDEO) - p.from) };
  });
  const punches = c.punch.map(([t, k]) => [quadro(c, t), k] as const);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0C1128" }}>
      <Sequence name="Vídeo" durationInFrames={VIDEO} premountFor={FPS}>
        <VideoVertical c={c} punches={punches} />
      </Sequence>

      <Sequence name="Gancho" durationInFrames={GANCHO} premountFor={FPS}>
        <Gancho topo={g.topo} riscada={g.riscada} destaque={g.destaque} fim={g.fim} {...gq} />
      </Sequence>
      <Sequence name="Flash gancho" from={gq.emDestaque} durationInFrames={6} premountFor={FPS}>
        <Flash intensidade={0.45} />
      </Sequence>
      <Sequence name="Flash entrada" from={GANCHO} durationInFrames={6} premountFor={FPS}>
        <Flash intensidade={0.3} />
      </Sequence>

      <Sequence name="Título fixo" from={GANCHO} durationInFrames={VIDEO - GANCHO} premountFor={FPS}>
        <TituloFixo etiqueta={c.titulo.etiqueta} linha1={c.titulo.linha1} linha2={c.titulo.linha2} />
      </Sequence>

      {comDuracao.map((p) => (
        <PalavrasCineticas
          key={`${p.l1}-${p.l2}-${p.from}`}
          name={`${p.l1} ${p.l2}`.trim()}
          from={p.from}
          durationInFrames={p.dur}
          premountFor={FPS}
          linha1={p.l1}
          linha2={p.l2}
          tamanho1={p.t1}
          tamanho2={p.t2}
          atrasoLinha2={p.atraso}
          topo={1170}
        />
      ))}

      <Sequence name="Assinatura" durationInFrames={VIDEO} premountFor={FPS}>
        <AssinaturaVertical />
      </Sequence>
      <BarraProgresso />

      <Sequence name="Chamada final" from={VIDEO} premountFor={FPS}>
        <ChamadaFinal linha1="E NA SUA EMPRESA?" linha2={c.chamada} acao="COMENTA AQUI E SEGUE" />
      </Sequence>

      <Audio
        name="Trilha"
        src={staticFile(`cortes/trilha-corte${c.id}.wav`)}
        premountFor={FPS}
        volume={(f) =>
          interpolate(f, [0, VIDEO - 8, VIDEO + 6, VIDEO + 50, VIDEO + CHAMADA], [0.12, 0.12, 0.6, 0.6, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
    </AbsoluteFill>
  );
};
