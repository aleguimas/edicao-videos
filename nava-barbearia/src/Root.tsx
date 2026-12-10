import { Composition } from "remotion";
import { BoasVindasNava, DURACAO_BOAS_VINDAS } from "./BoasVindas";

export const Root = () => (
  <Composition id="BoasVindasNava" component={BoasVindasNava} durationInFrames={DURACAO_BOAS_VINDAS} fps={30} width={1920} height={1080} />
);
