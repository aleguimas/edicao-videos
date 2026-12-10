import { Composition, Still } from "remotion";
import { Capa } from "./Capa";
import { Viral } from "./Viral";

// Duração do vídeo baixado: 13,77 s.
export const Root = () => (
  <>
    <Composition id="Viral" component={Viral} durationInFrames={413} fps={30} width={1080} height={1920} />
    <Still id="Capa" component={Capa} width={1080} height={1920} />
  </>
);
