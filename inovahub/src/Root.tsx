import React from "react";
import { Composition, Folder } from "remotion";
import { Abertura, Encerramento } from "./marca/Vinhetas";
import { TituloSecao } from "./marca/Letterings";
import { DemoLetterings, Guia } from "./Demos";
import { FPS } from "./marca/marca";

// Identidade visual do InovaHub Jaboatão: vinhetas e peças prontas em 16:9 e 9:16.
const FORMATOS = [
  { sufixo: "16x9", width: 1920, height: 1080 },
  { sufixo: "9x16", width: 1080, height: 1920 },
] as const;

export const Root = () => (
  <>
    <Composition id="Guia" component={Guia} durationInFrames={1} fps={FPS} width={1920} height={1080} />
    {FORMATOS.map(({ sufixo, width, height }) => (
      <Folder key={sufixo} name={`InovaHub-${sufixo}`}>
        <Composition
          id={`Abertura-${sufixo}`}
          component={Abertura}
          durationInFrames={150}
          fps={FPS}
          width={width}
          height={height}
          defaultProps={{ rotulo: "InovaMatch #5", titulo: "Network que gera negócios", tema: "escuro" as const }}
        />
        <Composition
          id={`AberturaClara-${sufixo}`}
          component={Abertura}
          durationInFrames={150}
          fps={FPS}
          width={width}
          height={height}
          defaultProps={{ rotulo: "InovaHub Jaboatão", titulo: "Conectando pessoas, ideias e oportunidades", tema: "claro" as const }}
        />
        <Composition
          id={`Encerramento-${sufixo}`}
          component={Encerramento}
          durationInFrames={180}
          fps={FPS}
          width={width}
          height={height}
          defaultProps={{ tema: "escuro" as const }}
        />
        <Composition
          id={`TituloSecao-${sufixo}`}
          component={TituloSecao}
          durationInFrames={90}
          fps={FPS}
          width={width}
          height={height}
          defaultProps={{ numero: "01", titulo: "Conexão Corporativa", subtitulo: "Inovação aberta", tema: "escuro" as const }}
        />
        <Composition id={`Letterings-${sufixo}`} component={DemoLetterings} durationInFrames={370} fps={FPS} width={width} height={height} />
      </Folder>
    ))}
  </>
);
