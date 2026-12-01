// Identidade visual do InovaHub Jaboatão nos vídeos.
// Fonte: "Guia de identidade visual InovaHub Jaboatão" (paleta Brasil — Tecnologia & Inovação)
// + site inovahubjaboatao.org + vídeo "Transformando Jaboatão na Pátria da Inovação".

export const COR = {
  // Principais
  verde: "#00D26A", // Verde Tecnológico — cor predominante (títulos, destaques)
  verdeEscuro: "#006A3D", // apoio / profundidade
  verdeClaro: "#E6F9F0", // destaque suave (fundos claros)
  // Secundárias
  azul: "#0052CC", // Azul Tecnológico — confiança
  petroleo: "#003B4D", // Azul Petróleo — sofisticação (fundos escuros)
  amarelo: "#FFC300", // Amarelo Moderno — energia
  cinzaClaro: "#E7EBEF",
  // Contraste (uso pontual)
  grafite: "#0D1117", // base escura
  branco: "#FFFFFF",
  lima: "#ABFF00",
  ciano: "#00E6FF",
  roxo: "#7B2CFF",
  pink: "#FF2D7A",
  // Texto
  texto: "#F5F8F7",
  textoSuave: "rgba(245,248,247,0.66)",
  textoEscuro: "#0D1117",
  textoEscuroSuave: "rgba(13,17,23,0.62)",
};

// "Elemento da marca": a faixa com a paleta, na ordem do guia (sem o grafite, que some no fundo escuro).
export const FAIXA = [
  COR.verde,
  COR.verdeEscuro,
  COR.azul,
  COR.petroleo,
  COR.amarelo,
  COR.cinzaClaro,
  COR.branco,
  COR.lima,
  COR.roxo,
  COR.pink,
];

// Versão curta da faixa (cores da bandeira), para detalhes pequenos.
export const FAIXA_BRASIL = [COR.verde, COR.amarelo, COR.azul, COR.verdeEscuro];

export const FONTE = {
  titulo: "'Exo 2', sans-serif", // títulos (guia: Exo 2 bold) — aspas: nome com número
  subtitulo: "Montserrat, sans-serif", // rótulos e subtítulos (semibold, caixa alta espaçada)
  corpo: "Inter, sans-serif", // texto corrido, cargos, legendas (também é a fonte do site)
};

export const FPS = 30;

// Frases da própria marca (site e guia) para vinhetas e encerramentos.
export const FRASES = {
  assinatura: "Conectar para transformar.",
  hero: "Conectando pessoas, ideias e oportunidades.",
  guia: "Inovação que conecta ideias, transforma pessoas e constrói o futuro.",
  cta: "Participe. Colabore. Transforme.",
  territorio: "Quem transforma um território? Todos.",
  site: "inovahubjaboatao.org",
};

// Recortes da logo em px da imagem original (1080x1080), medidos pelo canal alfa.
export const LOGO = {
  largura: 1080,
  altura: 1080,
  simbolo: { x0: 300, x1: 834, y0: 110, y1: 704 },
  inova: { x0: 115, x1: 633, y0: 704, y1: 866 },
  hub: { x0: 633, x1: 997, y0: 704, y1: 866 },
  jaboatao: { x0: 384, x1: 692, y0: 900, y1: 966 },
  // caixa do conteúdo visível (para centralizar)
  conteudo: { x0: 115, x1: 997, y0: 110, y1: 966 },
  // só símbolo + "inovahub" (sem "Jaboatão")
  semCidade: { x0: 115, x1: 997, y0: 110, y1: 866 },
};

export type Tema = "escuro" | "claro";
