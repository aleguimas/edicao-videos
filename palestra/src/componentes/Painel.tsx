import type React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { t } from "../dados/trechos";
import { Cantos } from "../marca/Cantos";
import { AZUL_GUIMAS, CINZA_SUB, DEGRADE_BARRA, fonteMono, fonteTexto, textoDegrade, TITULO } from "../marca/fonte";

// Painel do slide no lado direito da tela (o Guimas fica à esquerda, ver planos.ts).
// Todos os instantes ("inicio", "em", "conclusaoEm") são segundos do vídeo ORIGINAL, como na
// transcrição; o painel converte para o tempo da palestra editada. Cada item acende no
// momento em que é dito; os que ainda não foram ditos ficam apagados.

const suave = Easing.bezier(0.16, 1, 0.3, 1);
const formatar = (n: number) => Math.round(n).toLocaleString("pt-BR");

const useTempo = (inicio: number) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const base = t(inicio);
  // segundos (do início do painel) em que acontece um instante do original
  const rel = (original: number) => t(original) - base;
  const anim = (ini: number, dur = 0.5) =>
    interpolate(frame, [ini * fps, (ini + dur) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suave });
  return { frame, fps, durationInFrames, rel, anim };
};

type Casca = {
  readonly inicio: number;
  readonly etiqueta: string;
  readonly titulo1: string;
  readonly titulo2?: string;
  readonly conclusao?: string;
  readonly conclusaoEm?: number;
  readonly fonte?: string;
  readonly tamanhoTitulo?: number;
};

const CascaPainel: React.FC<Casca & { readonly children: React.ReactNode }> = ({
  inicio,
  etiqueta,
  titulo1,
  titulo2,
  conclusao,
  conclusaoEm,
  fonte,
  tamanhoTitulo = 66,
  children,
}) => {
  const { frame, fps, durationInFrames, rel, anim } = useTempo(inicio);
  const entrada = anim(0, 0.7);
  const saida = interpolate(frame, [durationInFrames - 0.5 * fps, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const conc = conclusaoEm !== undefined ? anim(rel(conclusaoEm)) : anim(1.2);
  return (
    <div
      style={{
        position: "absolute",
        top: 120,
        bottom: 120,
        right: 90,
        width: 840,
        translate: `${(1 - entrada) * 920 + saida * 920}px 0px`,
        opacity: Math.min(1, entrada * 1.5) * (1 - saida * 0.6),
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 28,
          backgroundColor: "rgba(12,17,40,0.96)",
          backdropFilter: "blur(16px)",
          backgroundImage:
            "radial-gradient(circle at 0% 0%, rgba(52,86,178,0.35), transparent 50%), radial-gradient(circle at 100% 100%, rgba(92,66,190,0.35), transparent 55%)",
          border: "1.5px solid rgba(143,169,230,0.3)",
          boxShadow: "0 30px 90px rgba(5,8,25,0.6)",
        }}
      />
      <Cantos margem={-14} tamanho={[80, 60]} espessura={4} />
      <div style={{ position: "absolute", inset: "48px 56px 44px", display: "flex", flexDirection: "column" }}>
        <div style={{ fontFamily: fonteMono, fontWeight: 500, fontSize: 18, letterSpacing: "7px", color: AZUL_GUIMAS, opacity: anim(0.25) }}>
          {etiqueta}
        </div>
        <div
          style={{
            ...TITULO,
            fontSize: tamanhoTitulo,
            lineHeight: 1.02,
            letterSpacing: "-1.5px",
            textTransform: "uppercase",
            marginTop: 14,
            opacity: anim(0.35),
            translate: `0px ${(1 - anim(0.35)) * 30}px`,
          }}
        >
          <span style={{ color: "#FFFFFF" }}>{titulo1}</span>
          {titulo2 ? (
            <>
              {" "}
              <span style={textoDegrade}>{titulo2}</span>
            </>
          ) : null}
        </div>
        <div style={{ width: 80 * anim(0.5), height: 5, borderRadius: 3, backgroundImage: DEGRADE_BARRA, marginTop: 22, flexShrink: 0 }} />
        <div style={{ marginTop: 32, display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>{children}</div>
        {conclusao ? (
          <div
            style={{
              ...TITULO,
              marginTop: 18,
              fontSize: 34,
              lineHeight: 1.12,
              letterSpacing: "-0.3px",
              color: "#FFFFFF",
              opacity: conc,
              translate: `0px ${(1 - conc) * 20}px`,
            }}
          >
            {conclusao}
          </div>
        ) : null}
        {fonte ? (
          <div style={{ marginTop: 14, fontFamily: fonteMono, fontSize: 13, letterSpacing: "1.5px", color: CINZA_SUB, opacity: 0.7 * anim(0.8) }}>
            {fonte}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------- Números grandes ----------
export type ItemNumero = {
  readonly valor: number;
  readonly prefixo?: string;
  readonly sufixo?: string;
  readonly texto: string;
  readonly nota?: string;
  readonly em: number; // s do original
};

export const PainelNumeros: React.FC<Casca & { readonly itens: readonly ItemNumero[]; readonly grade?: boolean }> = ({ itens, grade = false, ...casca }) => {
  const { frame, fps, rel, anim } = useTempo(casca.inicio);
  return (
    <CascaPainel {...casca}>
      <div
        style={
          grade
            ? { display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 30, rowGap: 22 }
            : { display: "flex", flexDirection: "column", gap: 24 }
        }
      >
        {itens.map((item, k) => {
          const em = rel(item.em);
          const aparece = anim(0.55 + k * 0.1);
          const aceso = anim(em, 0.45);
          const conta = interpolate(frame, [em * fps, (em + 0.9) * fps], [0, item.valor], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          const batida = interpolate(frame, [em * fps, (em + 0.12) * fps, (em + 0.4) * fps], [1, 1.08, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const numero = `${item.prefixo ?? ""}${formatar(aceso > 0 ? conta : item.valor)}${item.sufixo ?? ""}`;
          return (
            <div
              key={k}
              style={{
                display: "flex",
                flexDirection: grade ? "column" : "row",
                alignItems: grade ? "flex-start" : "center",
                gap: grade ? 4 : 30,
                opacity: aparece * (0.22 + 0.78 * aceso),
                translate: `${(1 - aparece) * 40}px 0px`,
              }}
            >
              <div
                style={{
                  ...TITULO,
                  width: grade ? undefined : 300,
                  flexShrink: 0,
                  fontSize: grade ? 76 : Math.min(100, 300 / (numero.length * 0.56)),
                  lineHeight: 1,
                  letterSpacing: "-3px",
                  textAlign: grade ? "left" : "right",
                  whiteSpace: "nowrap",
                  scale: String(batida),
                  transformOrigin: grade ? "left center" : "right center",
                  ...(aceso > 0 ? textoDegrade : { color: "#FFFFFF" }),
                }}
              >
                {numero}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ fontFamily: fonteTexto, fontWeight: 500, fontSize: grade ? 25 : 29, lineHeight: 1.2, color: "#FFFFFF" }}>{item.texto}</div>
                {item.nota ? <div style={{ fontFamily: fonteMono, fontSize: 16, letterSpacing: "2px", color: CINZA_SUB }}>{item.nota}</div> : null}
              </div>
            </div>
          );
        })}
      </div>
    </CascaPainel>
  );
};

// ---------- Lista de pontos (cartões que acendem) ----------
export type ItemLista = {
  readonly titulo: string;
  readonly texto?: string;
  readonly marca?: string; // número, data ou rótulo à esquerda (ex.: "1", "9 OUT")
  readonly em: number; // s do original
};

export const PainelLista: React.FC<Casca & { readonly itens: readonly ItemLista[]; readonly colunas?: 1 | 2 }> = ({ itens, colunas = 1, ...casca }) => {
  const { frame, fps, rel, anim } = useTempo(casca.inicio);
  const compacto = itens.length > 4 || colunas === 2;
  const denso = itens.length > 4 && colunas === 1;
  return (
    <CascaPainel {...casca}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: colunas === 2 ? "1fr 1fr" : "1fr",
          gap: denso ? 9 : compacto ? 14 : 18,
        }}
      >
        {itens.map((item, k) => {
          const em = rel(item.em);
          const aparece = anim(0.55 + k * 0.08);
          const aceso = anim(em, 0.45);
          const destaque = interpolate(frame, [em * fps, (em + 0.15) * fps, (em + 0.6) * fps], [0, 1, 0.55], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={k}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                padding: denso ? "9px 18px" : compacto ? "14px 20px" : "18px 24px",
                borderRadius: 16,
                backgroundColor: `rgba(111,143,242,${0.05 + 0.1 * aceso})`,
                border: `1.5px solid rgba(143,169,230,${0.12 + 0.4 * destaque})`,
                opacity: aparece * (0.28 + 0.72 * aceso),
                translate: `${(1 - aparece) * 40}px 0px`,
              }}
            >
              {item.marca ? (
                <div
                  style={{
                    ...TITULO,
                    minWidth: item.marca.length > 2 ? 118 : 56,
                    fontSize: item.marca.length > 2 ? 34 : denso ? 38 : compacto ? 46 : 54,
                    lineHeight: 1,
                    textAlign: "center",
                    letterSpacing: "-1px",
                    whiteSpace: "nowrap",
                    ...(aceso > 0 ? textoDegrade : { color: "#FFFFFF" }),
                  }}
                >
                  {item.marca}
                </div>
              ) : null}
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ ...TITULO, fontSize: denso ? 26 : compacto ? 29 : 34, lineHeight: 1.05, color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "-0.3px" }}>
                  {item.titulo}
                </div>
                {item.texto ? (
                  <div style={{ fontFamily: fonteTexto, fontWeight: 400, fontSize: denso ? 19 : compacto ? 21 : 24, lineHeight: 1.25, color: "#C9D2EE" }}>{item.texto}</div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </CascaPainel>
  );
};

// ---------- Comparativo (duas colunas) ----------
type Coluna = { readonly titulo: string; readonly itens: readonly string[]; readonly em: number };

export const PainelComparativo: React.FC<Casca & { readonly esquerda: Coluna; readonly direita: Coluna }> = ({ esquerda, direita, ...casca }) => {
  const { rel, anim } = useTempo(casca.inicio);
  const coluna = (c: Coluna, forte: boolean) => {
    const aceso = anim(rel(c.em), 0.5);
    return (
      <div
        style={{
          flex: 1,
          padding: "24px 26px",
          borderRadius: 18,
          backgroundColor: forte ? `rgba(111,143,242,${0.06 + 0.12 * aceso})` : "rgba(255,255,255,0.04)",
          border: `1.5px solid rgba(143,169,230,${forte ? 0.15 + 0.35 * aceso : 0.15})`,
          opacity: 0.3 + 0.7 * aceso,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ ...TITULO, fontSize: 38, textTransform: "uppercase", letterSpacing: "-0.5px", ...(forte ? textoDegrade : { color: "#FFFFFF" }) }}>{c.titulo}</div>
        {c.itens.map((it, k) => {
          const p = anim(rel(c.em) + 0.15 + k * 0.12, 0.4);
          return (
            <div key={k} style={{ display: "flex", gap: 12, alignItems: "flex-start", opacity: 0.25 + 0.75 * p, translate: `${(1 - p) * 20}px 0px` }}>
              <div style={{ fontFamily: fonteMono, fontSize: 22, color: forte ? "#9A7BF0" : CINZA_SUB, marginTop: 2 }}>{forte ? "→" : "·"}</div>
              <div style={{ fontFamily: fonteTexto, fontSize: 24, lineHeight: 1.25, color: "#FFFFFF" }}>{it}</div>
            </div>
          );
        })}
      </div>
    );
  };
  return (
    <CascaPainel {...casca}>
      <div style={{ display: "flex", gap: 20, flex: 1 }}>
        {coluna(esquerda, false)}
        {coluna(direita, true)}
      </div>
    </CascaPainel>
  );
};
