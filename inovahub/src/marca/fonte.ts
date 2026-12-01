import { continueRender, delayRender, staticFile } from "remotion";

// Fontes locais (sem depender de internet no render). Arquivos variáveis, subconjunto latin.
const FONTES = [
  { familia: "Exo 2", arquivo: "exo2.woff2", peso: "100 900" },
  { familia: "Montserrat", arquivo: "montserrat.woff2", peso: "100 900" },
  { familia: "Inter", arquivo: "inter.woff2", peso: "100 900" },
];

let carregado = false;
export const carregarFontes = () => {
  if (carregado || typeof document === "undefined") return;
  carregado = true;
  const handle = delayRender("fontes do InovaHub");
  Promise.all(
    FONTES.map(async (f) => {
      const face = new FontFace(f.familia, `url(${staticFile(`fontes/${f.arquivo}`)}) format("woff2")`, {
        weight: f.peso,
      });
      await face.load();
      document.fonts.add(face);
    }),
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
};
