import { Composition, Still } from "remotion";
import { CapaSBPlast } from "./Capa";
import { ApresentacaoSBPlast, DURACAO } from "./Video";

export const Root = () => (
  <>
    <Composition id="ApresentacaoSBPlast" component={ApresentacaoSBPlast} durationInFrames={DURACAO} fps={30} width={1920} height={1080} />
    <Still id="CapaSBPlast" component={CapaSBPlast} width={1280} height={720} />
  </>
);
