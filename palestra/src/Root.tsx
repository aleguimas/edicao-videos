import { Composition } from "remotion";
import { DURACAO_MODELO, Modelo } from "./Modelo";
import { Capa } from "./Capa";
import { DURACAO_TOTAL, Palestra } from "./Palestra";
import { CapaCorte } from "./corte/CapaCorte";
import { CHAMADA, CorteGuimas, framesVideo } from "./corte/CorteGuimas";
import { CORTES } from "./corte/cortes-dados";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Palestra" component={Palestra} durationInFrames={Math.round(DURACAO_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Modelo" component={Modelo} durationInFrames={DURACAO_MODELO * 30} fps={30} width={1920} height={1080} />
    <Composition id="Capa" component={Capa} durationInFrames={1} fps={30} width={1280} height={720} />
    {CORTES.map((c) => (
      <Composition
        key={c.id}
        id={`Corte${c.id}`}
        component={CorteGuimas}
        defaultProps={{ dados: c }}
        durationInFrames={framesVideo(c) + CHAMADA}
        fps={30}
        width={1080}
        height={1920}
      />
    ))}
    {CORTES.map((c) => (
      <Composition key={c.id} id={`CapaCorte${c.id}`} component={CapaCorte} defaultProps={{ dados: c }} durationInFrames={1} fps={30} width={1080} height={1920} />
    ))}
  </>
);
