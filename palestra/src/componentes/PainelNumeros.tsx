import type React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Cantos } from "../marca/Cantos";
import { AZUL_GUIMAS, CINZA_SUB, DEGRADE_BARRA, fonteMono, fonteTexto, textoDegrade, TITULO } from "../marca/fonte";

export type ItemNumero = {
  readonly valor: number;
  readonly prefixo?: string;
  readonly sufixo?: string;
  readonly texto: string;
  readonly nota?: string;
  readonly em: number; // s depois do início do painel, quando o número é dito
};

type Props = {
  readonly etiqueta: string;
  readonly titulo1: string;
  readonly titulo2: string; // parte do título em degradê
  readonly itens: readonly ItemNumero[];
  readonly conclusao?: string;
  readonly conclusaoEm?: number;
  readonly fonte: string;
};

const suave = Easing.bezier(0.16, 1, 0.3, 1);

// Painel do slide (lado direito da tela, o Guimas fica à esquerda): etiqueta, título e os
// números do slide. Cada número acende e conta no momento em que é dito; os que ainda não
// foram ditos ficam apagados, para o painel acompanhar a fala.
export const PainelNumeros: React.FC<Props> = ({ etiqueta, titulo1, titulo2, itens, conclusao, conclusaoEm = 0, fonte }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const anim = (ini: number, dur = 0.5) =>
    interpolate(frame, [ini * fps, (ini + dur) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suave });
  const entrada = anim(0, 0.7);
  const saida = interpolate(frame, [durationInFrames - 0.5 * fps, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 120,
        bottom: 120,
        right: 90,
        width: 820,
        translate: `${(1 - entrada) * 900 + saida * 900}px 0px`,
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
      <div style={{ position: "absolute", inset: "52px 60px", display: "flex", flexDirection: "column" }}>
        <div style={{ fontFamily: fonteMono, fontWeight: 500, fontSize: 18, letterSpacing: "7px", color: AZUL_GUIMAS, opacity: anim(0.25) }}>
          {etiqueta}
        </div>
        <div
          style={{
            ...TITULO,
            fontSize: 74,
            lineHeight: 1,
            letterSpacing: "-2px",
            textTransform: "uppercase",
            marginTop: 16,
            opacity: anim(0.35),
            translate: `0px ${(1 - anim(0.35)) * 30}px`,
          }}
        >
          <span style={{ color: "#FFFFFF" }}>{titulo1} </span>
          <span style={textoDegrade}>{titulo2}</span>
        </div>
        <div style={{ width: 80 * anim(0.5), height: 5, borderRadius: 3, backgroundImage: DEGRADE_BARRA, marginTop: 26 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 40 }}>
          {itens.map((item, k) => {
            const aparece = anim(0.55 + k * 0.12);
            const aceso = anim(item.em, 0.45);
            const conta = interpolate(frame, [item.em * fps, (item.em + 0.9) * fps], [0, item.valor], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            const batida = interpolate(frame, [item.em * fps, (item.em + 0.12) * fps, (item.em + 0.4) * fps], [1, 1.08, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={k}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 34,
                  opacity: aparece * (0.22 + 0.78 * aceso),
                  translate: `${(1 - aparece) * 40}px 0px`,
                }}
              >
                <div
                  style={{
                    ...TITULO,
                    width: 250,
                    flexShrink: 0,
                    fontSize: 104,
                    lineHeight: 1,
                    letterSpacing: "-3px",
                    textAlign: "right",
                    scale: String(batida),
                    ...(aceso > 0 ? textoDegrade : { color: "#FFFFFF" }),
                  }}
                >
                  {item.prefixo ?? ""}
                  {aceso > 0 ? Math.round(conta) : item.valor}
                  {item.sufixo ?? ""}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontFamily: fonteTexto, fontWeight: 500, fontSize: 30, lineHeight: 1.2, color: "#FFFFFF" }}>{item.texto}</div>
                  {item.nota ? (
                    <div style={{ fontFamily: fonteMono, fontSize: 17, letterSpacing: "2px", color: CINZA_SUB }}>{item.nota}</div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        {conclusao ? (
          <div
            style={{
              ...TITULO,
              marginTop: "auto",
              fontSize: 38,
              lineHeight: 1.1,
              letterSpacing: "-0.5px",
              color: "#FFFFFF",
              opacity: anim(conclusaoEm),
              translate: `0px ${(1 - anim(conclusaoEm)) * 20}px`,
            }}
          >
            {conclusao}
          </div>
        ) : null}
        <div
          style={{
            marginTop: conclusao ? 18 : "auto",
            fontFamily: fonteMono,
            fontSize: 14,
            letterSpacing: "1.5px",
            color: CINZA_SUB,
            opacity: 0.7 * anim(0.8),
          }}
        >
          {fonte}
        </div>
      </div>
    </div>
  );
};
