import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { CAMERA_MODELO } from "./camera/camera-modelo";
import { CameraVirtual } from "./componentes/CameraVirtual";
import { Assinatura, Capitulo, Fala, Tarja } from "./componentes/Elementos";
import { PainelNumeros } from "./componentes/PainelNumeros";
import "./marca/fonte";

// Modelo de 20 s para validar o visual da palestra completa (16:9, YouTube).
// Trecho 11:37–12:00 do original ("rasgou o seu dinheiro" → 69%), sem a pausa depois do "Fato".
// video/modelo.mp4 começa em 11:36 (696 s) do original; os trechos abaixo são segundos nesse arquivo.
export const DURACAO_MODELO = 20;

export const Modelo: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0B0C" }}>
      <CameraVirtual
        arquivo="video/modelo.mp4"
        trechos={[
          { ini: 1.9, fim: 11.1 }, // "Trouxe o cliente… Rasgou o seu dinheiro. Fato."
          { ini: 13.45, fim: 24.25 }, // "Não atendi… 69% dos brasileiros… no último ano."
        ]}
        camera={CAMERA_MODELO}
        zoom={[
          [0, 1.4],
          [9.18, 1.52],
          [9.2, 1.75], // emenda: corte seco para o plano fechado
          [11.7, 1.75],
          [12.8, 1.38],
          [20, 1.44],
        ]}
        alvoX={[
          [0, 960],
          [11.9, 960],
          [12.9, 500], // abre espaço para o painel do slide
          [20, 500],
        ]}
        punches={[
          [6.26, 0.14], // "Rasgou"
          [8.52, 0.08], // "Fato"
        ]}
      />

      <Assinatura />

      <Capitulo from={0.2 * fps} durationInFrames={19.8 * fps} premountFor={fps} numero="02" titulo="O abismo da IA" />

      <Tarja
        from={0.3 * fps}
        durationInFrames={3 * fps}
        premountFor={fps}
        nome="Alexandre Guimarães"
        cargo="Inovação · automação · agentes de IA"
      />

      <Fala
        from={3.3 * fps}
        durationInFrames={5.9 * fps}
        premountFor={fps}
        linha1="Trouxe o cliente e não atendeu?"
        linha2="Rasgou o seu dinheiro."
        atrasoLinha2={2.96}
        tamanho={92}
      />

      <Sequence from={12 * fps} durationInFrames={8 * fps} premountFor={fps} name="Slide 3 · O abismo da IA">
        <PainelNumeros
          etiqueta="IA NOS NEGÓCIOS"
          titulo1="O abismo"
          titulo2="da IA"
          itens={[
            { valor: 69, sufixo: "%", texto: "dos brasileiros ampliaram o uso de IA no último ano", nota: "MUNDO: 51%", em: 1.19 },
            { valor: 31, sufixo: "%", texto: "dizem que a IA melhorou a experiência de atendimento", em: 99 },
            { valor: 41, sufixo: "%", texto: "dizem que o humano recebe pouco ou nenhum histórico da IA", em: 99 },
          ]}
          fonte="ZENDESK CX TRENDS 2026 · IPSOS CX 2026 · TWILIO 2026"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
