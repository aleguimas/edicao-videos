import { Audio } from "@remotion/media";
import type React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AnaPip } from "../ana/Ana";
import { ANTES, type Cena, FPS, marca, type Vozes } from "../ana/voz";
import { LegendaV } from "../cortes/Vertical";
import { CINZA, fontFamily, fonteMono, textoDegrade, TITULO, VERDE } from "../fonte";
import { Fundo, montarRoteiro } from "../verbas/Montagem";
import vozes from "../voz-economia-dia.json";

// Vídeo 9:16 para redes: a economia da Simplí no Agentic Office já no dia 04/12/2026.
// Números do dashboard "Mês atual" (gravações em manuais simplí/dia/). Todo em motion, com a Ana.
// Área segura das redes: nada importante acima de y=220, abaixo de y=1540 nem nos 140 px da direita.
const V = vozes as unknown as Vozes;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Y_LEG = 1395;

// ---------- peças
const useMola = (de: number, damping = 14, stiffness = 140) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - de, fps, config: { damping, stiffness } });
};

// entra com escala e desfoque (impacto), opcionalmente sai
const Bate: React.FC<{ de: number; ate?: number; style?: React.CSSProperties; children: React.ReactNode; de0?: number }> = ({ de, ate, style, children }) => {
  const frame = useCurrentFrame();
  const s = useMola(de, 12, 170);
  if (frame < de) return null;
  const sai = ate === undefined ? 1 : interpolate(frame, [ate, ate + 6], [1, 0], clamp);
  const blur = interpolate(s, [0, 1], [16, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, paddingRight: 0, display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.min(1, s * 1.4) * sai, transform: `scale(${1.5 - 0.5 * s})`, filter: `blur(${blur}px)`, ...style }}>
      {children}
    </div>
  );
};

// número que sobe de 0 até o valor, travando no fim
const Conta: React.FC<{ de: number; dur: number; ate: number; fmt: (n: number) => string; style?: React.CSSProperties }> = ({ de, dur, ate, fmt, style }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [de, de + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{fmt(ate * t)}</span>;
};

const Rotulo: React.FC<{ children: React.ReactNode; cor?: string; tam?: number }> = ({ children, cor = VERDE, tam = 30 }) => (
  <div style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: tam, letterSpacing: 6, color: cor, textAlign: "center" }}>{children}</div>
);

const Grande: React.FC<{ children: React.ReactNode; tam: number; degrade?: boolean; style?: React.CSSProperties }> = ({ children, tam, degrade, style }) => (
  <div style={{ ...TITULO, fontSize: tam, lineHeight: 1, color: "white", textAlign: "center", letterSpacing: -2, ...(degrade ? textoDegrade : {}), ...(degrade ? { filter: "drop-shadow(0 0 40px rgba(60,224,30,0.45))" } : {}), ...style }}>
    {children}
  </div>
);

// flash verde no momento de um número importante
const Flash: React.FC<{ em: number }> = ({ em }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [em, em + 2, em + 14], [0, 0.35, 0], clamp);
  return <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, rgba(60,224,30,0.9), transparent 60%)", opacity: o, pointerEvents: "none" }} />;
};

// tremida curta da cena no impacto
const useTremor = (ems: number[]) => {
  const frame = useCurrentFrame();
  let dx = 0;
  let dy = 0;
  for (const em of ems) {
    const k = interpolate(frame, [em, em + 10], [1, 0], clamp);
    if (frame >= em) {
      dx += Math.sin(frame * 2.3) * 10 * k;
      dy += Math.cos(frame * 1.9) * 8 * k;
    }
  }
  return `translate(${dx}px, ${dy}px)`;
};

// cabeçalho: Ana falando + marca + título. Fica no topo, abaixo da área da interface (y 220)
const Cabecalho: React.FC<{ c: Cena }> = ({ c }) => (
  <>
    <div style={{ position: "absolute", left: 60, top: 222, width: 150 + 56, height: 150 + 56 }}>
      <AnaPip fala={c.fala} entra={-30} tamanho={150} />
    </div>
    <div style={{ position: "absolute", left: 250, top: 240, right: 150 }}>
      <div style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 24, letterSpacing: 5, color: VERDE }}>AGENTIC OFFICE · DIA 04/12</div>
      <div style={{ ...TITULO, fontSize: 54, lineHeight: 1.02, color: "white", marginTop: 8 }}>
        A ECONOMIA <span style={textoDegrade}>DA SIMPLÍ</span>
      </div>
    </div>
  </>
);

// ---------- cenas
type Tela = React.FC<{ c: Cena }>;
const Y0 = 520; // começo do palco

// 1. gancho: 04/12 e 50 horas economizadas
const Cena1: Tela = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const horas = m("cinquenta") - 4;
  const sai04 = interpolate(frame, [horas - 10, horas], [1, 0], clamp);
  const zoom = interpolate(frame, [0, c.dur], [1, 1.05]);
  return (
    <AbsoluteFill style={{ transform: `${useTremor([horas])} scale(${zoom})` }}>
      <div style={{ opacity: sai04 }}>
        <Bate de={-12} style={{ top: Y0 + 20 }}>
          <Rotulo tam={34}>DEZEMBRO DE 2026</Rotulo>
          <Grande tam={270} style={{ marginTop: 10 }}>
            04<span style={{ color: VERDE }}>/</span>12
          </Grande>
        </Bate>
        <Bate de={m("mal") - 3} style={{ top: Y0 + 430 }}>
          <div style={{ background: "white", color: "#0B0B0C", ...TITULO, fontSize: 64, padding: "10px 30px", borderRadius: 10, transform: "rotate(-2deg)" }}>O MÊS MAL COMEÇOU</div>
        </Bate>
      </div>
      <Bate de={horas} style={{ top: Y0 - 10 }}>
        <Rotulo tam={34}>JÁ ECONOMIZAMOS</Rotulo>
        <Grande tam={300} degrade style={{ marginTop: 14 }}>
          <Conta de={horas} dur={22} ate={50} fmt={(n) => `${Math.round(n)}h`} />
        </Grande>
        <Grande tam={92} style={{ marginTop: 6 }}>DE TRABALHO</Grande>
        <div style={{ fontFamily, fontWeight: 700, fontSize: 34, color: CINZA, marginTop: 18 }}>50h 30min no mês, até agora</div>
      </Bate>
      <Flash em={horas} />
    </AbsoluteFill>
  );
};

// 2. 40 tarefas: grade de 40 quadradinhos que se acendem
const Cena2: Tela = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const de = m("quarenta") - 4;
  const lado = 96;
  const gap = 14;
  return (
    <AbsoluteFill>
      <Bate de={de} style={{ top: Y0 - 20 }}>
        <Grande tam={260} degrade>
          <Conta de={de} dur={26} ate={40} fmt={(n) => String(Math.round(n))} />
        </Grande>
        <Grande tam={70} style={{ marginTop: 4 }}>TAREFAS CONCLUÍDAS</Grande>
      </Bate>
      <div style={{ position: "absolute", left: (1080 - (8 * lado + 7 * gap)) / 2, top: Y0 + 380, display: "grid", gridTemplateColumns: `repeat(8, ${lado}px)`, gap }}>
        {Array.from({ length: 40 }, (_, i) => {
          const t = de + 4 + i * 0.6;
          const s = interpolate(frame, [t, t + 6], [0, 1], clamp);
          return (
            <div key={i} style={{ width: lado, height: lado * 0.7, borderRadius: 10, border: `2px solid ${s > 0.5 ? VERDE : "rgba(255,255,255,0.12)"}`, background: `rgba(60,224,30,${0.18 * s})`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.6 + 0.4 * s})`, opacity: 0.3 + 0.7 * s }}>
              <svg width="40" height="40" viewBox="0 0 24 24" style={{ opacity: s }}>
                <path d="M4 12.5l5 5L20 6.5" fill="none" stroke={VERDE} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          );
        })}
      </div>
      <Bate de={m("agentes") - 3} style={{ top: Y0 + 700 }}>
        <Rotulo>FEITAS PELOS AGENTES DE IA</Rotulo>
      </Bate>
      <Flash em={de} />
    </AbsoluteFill>
  );
};

// 3. agentes 1h14min × pessoa 51h45min: barras
const Barra: React.FC<{ de: number; rotulo: string; valor: React.ReactNode; frac: number; cor: string; brilho?: boolean }> = ({ de, rotulo, valor, frac, cor, brilho }) => {
  const frame = useCurrentFrame();
  const s = useMola(de, 16, 120);
  const w = interpolate(frame, [de, de + 30], [0, frac], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (frame < de) return null;
  return (
    <div style={{ opacity: s, transform: `translateY(${(1 - s) * 30}px)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: CINZA }}>{rotulo}</div>
        <div style={{ ...TITULO, fontSize: 86, color: brilho ? VERDE : "white" }}>{valor}</div>
      </div>
      <div style={{ marginTop: 14, height: 64, borderRadius: 12, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
        <div style={{ width: `${Math.max(w * 100, 1.5)}%`, height: "100%", borderRadius: 12, background: cor, boxShadow: brilho ? "0 0 30px rgba(60,224,30,0.7)" : "none" }} />
      </div>
    </div>
  );
};
const Cena3: Tela = ({ c }) => {
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const ag = m("agentes") - 3;
  const pe = m("pessoa") - 3;
  return (
    <AbsoluteFill style={{ transform: useTremor([m("cinquenta")]) }}>
      <Bate de={0} style={{ top: Y0 - 10 }}>
        <Grande tam={72}>
          A MESMA <span style={textoDegrade}>QUANTIDADE</span>
        </Grande>
        <Grande tam={72}>DE TRABALHO</Grande>
      </Bate>
      <div style={{ position: "absolute", left: 80, right: 150, top: Y0 + 250, display: "flex", flexDirection: "column", gap: 80 }}>
        <Barra de={ag} rotulo="AGENTES DE IA" valor="1h 14min" frac={74 / 3105} cor={VERDE} brilho />
        <Barra de={pe} rotulo="UMA PESSOA" valor={<Conta de={pe} dur={30} ate={3105} fmt={(n) => `${Math.floor(n / 60)}h ${(Math.round(n % 60) < 10 ? "0" : "") + Math.round(n % 60)}min`} />} frac={1} cor="linear-gradient(90deg, #FF8A80, #FF5A4E)" />
      </div>
      <Flash em={m("cinquenta")} />
    </AbsoluteFill>
  );
};

// 4. 98% e 41,8x
const Cena4: Tela = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const de = m("Noventa") - 4;
  const x = m("quarenta") - 4;
  const p = interpolate(frame, [de, de + 34], [0, 0.98], { ...clamp, easing: Easing.out(Easing.cubic) });
  const R = 250;
  const C = 2 * Math.PI * R;
  const sobe = interpolate(frame, [x - 6, x + 6], [0, -150], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ transform: useTremor([x]) }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: Y0 + 10, display: "flex", justifyContent: "center", transform: `translateY(${sobe}px) scale(${interpolate(sobe, [-150, 0], [0.78, 1])})` }}>
        <div style={{ position: "relative", width: 2 * R + 60, height: 2 * R + 60, opacity: useMola(de - 6) }}>
          <svg width={2 * R + 60} height={2 * R + 60} style={{ position: "absolute", transform: "rotate(-90deg)" }}>
            <circle cx={R + 30} cy={R + 30} r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={34} />
            <circle cx={R + 30} cy={R + 30} r={R} fill="none" stroke={VERDE} strokeWidth={34} strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} style={{ filter: "drop-shadow(0 0 18px rgba(60,224,30,0.8))" }} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <Grande tam={190} degrade>{Math.round(p * 100)}%</Grande>
            <Rotulo tam={28}>DE ECONOMIA</Rotulo>
            <Rotulo tam={28} cor={CINZA}>SOBRE O TEMPO HUMANO</Rotulo>
          </div>
        </div>
      </div>
      <Bate de={x} style={{ top: Y0 + 540 }}>
        <div style={{ background: VERDE, color: "#0B0B0C", ...TITULO, fontSize: 120, lineHeight: 1, padding: "16px 40px 10px", borderRadius: 16, transform: "rotate(-3deg)", boxShadow: "0 0 60px rgba(60,224,30,0.5)" }}>41,8x</div>
        <Grande tam={64} style={{ marginTop: 24 }}>MAIS PRODUTIVO</Grande>
      </Bate>
      <Flash em={x} />
    </AbsoluteFill>
  );
};

// 5. R$ 1.681 em 4 dias, com moedas subindo
const Moedas: React.FC<{ de: number }> = ({ de }) => {
  const frame = useCurrentFrame();
  if (frame < de) return null;
  return (
    <>
      {Array.from({ length: 22 }, (_, i) => {
        const x = (i * 197) % 960 + 40;
        const v = 6 + ((i * 37) % 9);
        const t = frame - de - (i % 7) * 3;
        const y = 1500 - t * v;
        const o = interpolate(t, [0, 6, 50, 70], [0, 0.8, 0.5, 0], clamp);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: 44, height: 44, borderRadius: "50%", border: `3px solid ${VERDE}`, color: VERDE, fontFamily, fontWeight: 900, fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center", opacity: o, transform: `rotate(${t * 6}deg)` }}>
            $
          </div>
        );
      })}
    </>
  );
};
const Cena5: Tela = ({ c }) => {
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const de = m("mil") - 4;
  const dias = m("quatro") - 4;
  return (
    <AbsoluteFill style={{ transform: useTremor([de, dias]) }}>
      <Moedas de={de} />
      <Bate de={de} style={{ top: Y0 + 40 }}>
        <Rotulo tam={34}>VALOR ECONOMIZADO</Rotulo>
        <Grande tam={168} degrade style={{ marginTop: 18 }}>
          <Conta de={de} dur={30} ate={1681} fmt={(n) => `R$ ${Math.round(n).toLocaleString("pt-BR")}`} />
        </Grande>
      </Bate>
      <Bate de={dias} style={{ top: Y0 + 420 }}>
        <div style={{ background: "white", color: "#0B0B0C", ...TITULO, fontSize: 110, lineHeight: 1, padding: "18px 44px 12px", borderRadius: 14, transform: "rotate(2deg)" }}>
          EM 4 DIAS
        </div>
      </Bate>
      <Flash em={de} />
      <Flash em={dias} />
    </AbsoluteFill>
  );
};

// 6. mês inteiro (calendário) → na sua empresa → marca
const Cena6: Tela = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const inteiro = m("inteiro") - 6;
  const empresa = m("imagina", 1) - 4;
  const marcaDe = m("Agentic") - 4;
  const saiCal = interpolate(frame, [empresa - 8, empresa], [1, 0], clamp);
  const saiPerg = interpolate(frame, [marcaDe + 1, marcaDe + 6], [1, 0], clamp);
  const lado = 104;
  const gap = 12;
  return (
    <AbsoluteFill>
      <div style={{ opacity: saiCal }}>
        <Bate de={0} style={{ top: Y0 - 10 }}>
          <Grande tam={76}>
            IMAGINA O <span style={textoDegrade}>MÊS INTEIRO</span>
          </Grande>
        </Bate>
        <div style={{ position: "absolute", left: (1080 - (7 * lado + 6 * gap)) / 2, top: Y0 + 140, display: "grid", gridTemplateColumns: `repeat(7, ${lado}px)`, gap }}>
          {Array.from({ length: 31 }, (_, i) => {
            const dia = i + 1;
            const feito = dia <= 4;
            const t = inteiro + (dia - 5) * 0.9;
            const s = feito ? 1 : interpolate(frame, [t, t + 5], [0, 1], clamp);
            return (
              <div key={i} style={{ height: lado * 0.78, borderRadius: 10, border: `2px solid ${feito ? VERDE : s > 0.5 ? "rgba(60,224,30,0.6)" : "rgba(255,255,255,0.12)"}`, background: feito ? VERDE : `rgba(60,224,30,${0.22 * s})`, color: feito ? "#0B0B0C" : "white", fontFamily, fontWeight: 900, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center", opacity: frame >= i * 0.7 ? 1 : 0 }}>
                {dia}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ opacity: saiPerg }}>
        <Bate de={empresa} style={{ top: Y0 + 160 }}>
          <Grande tam={100}>IMAGINA ISSO</Grande>
          <Grande tam={100} degrade style={{ marginTop: 10 }}>
            NA SUA EMPRESA
          </Grande>
        </Bate>
      </div>
      <Bate de={marcaDe} style={{ top: Y0 + 80 }}>
        <Img src={staticFile("midia/logo-agentic-office.png")} style={{ width: 760 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 70 }}>
          <div style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 28, letterSpacing: 5, color: CINZA }}>UMA SOLUÇÃO</div>
          <Img src={staticFile("midia/logo-simpli-fundo-escuro.png")} style={{ height: 96 }} />
        </div>
        <div style={{ marginTop: 70, background: VERDE, color: "#0B0B0C", borderRadius: 14, padding: "20px 50px", ...TITULO, fontSize: 46, boxShadow: "0 0 50px rgba(60,224,30,0.45)" }}>simpli.ia.br</div>
      </Bate>
    </AbsoluteFill>
  );
};

// ---------- montagem
// ganho linear da voz por fala (dB), medido com loudnorm: iguala as falas entre si; mix final
// ≈ -15,5 LUFS com pico abaixo de -1,5 dBTP (medido no MP4)
const GANHO_DB: Record<string, number> = { "ed-1": 2.8, "ed-2": 4.6, "ed-3": 2.5, "ed-4": 3.7, "ed-5": 3.4, "ed-6": 2.4 };
const TELAS: Record<string, Tela> = { "ed-1": Cena1, "ed-2": Cena2, "ed-3": Cena3, "ed-4": Cena4, "ed-5": Cena5, "ed-6": Cena6 };
const ROTEIRO = montarRoteiro(V, ["ed-1", "ed-2", "ed-3", "ed-4", "ed-5", ["ed-6", 50]]);
export const DURACAO_ECONOMIA_DIA = ROTEIRO.duracao;

// fundo com brilho que respira
const Brilho: React.FC = () => {
  const frame = useCurrentFrame();
  const a = 0.14 + 0.06 * Math.sin(frame / 22);
  const x = 50 + 18 * Math.sin(frame / 70);
  return <AbsoluteFill style={{ background: `radial-gradient(circle at ${x}% 48%, rgba(60,224,30,${a}), transparent 55%)` }} />;
};

const Troca: React.FC<{ dur: number; children: React.ReactNode; primeira: boolean }> = ({ dur, children, primeira }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 4, dur - 4, dur], [primeira ? 1 : 0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const EconomiaDia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = ROTEIRO.duracao;
  const falas = ROTEIRO.itens.filter((i): i is Extract<(typeof ROTEIRO.itens)[number], { tipo: "fala" }> => i.tipo === "fala");
  return (
    <AbsoluteFill style={{ width: 1080, height: 1920 }}>
      <Fundo />
      <Brilho />
      {falas.map(({ c }, i) => {
        const T = TELAS[c.id];
        return (
          <Sequence key={c.id} name={c.id} from={c.de} durationInFrames={c.dur} premountFor={fps}>
            <Troca dur={c.dur} primeira={i === 0}>
              <T c={c} />
            </Troca>
            <Cabecalho c={c} />
            <LegendaV fala={c.fala} y={Y_LEG} />
            <Sequence from={ANTES} layout="none">
              <Audio src={staticFile(`voz/economia-dia/${c.id}.mp3`)} volume={10 ** (GANHO_DB[c.id] / 20)} />
            </Sequence>
          </Sequence>
        );
      })}
      {/* barra de progresso */}
      <div style={{ position: "absolute", left: 0, top: 0, height: 10, width: `${(frame / dur) * 100}%`, background: VERDE, boxShadow: "0 0 16px rgba(60,224,30,0.7)", zIndex: 80 }} />
      <Audio src={staticFile("trilha-economia-dia.mp3")} volume={(f) => 0.13 * interpolate(f, [0, 8, dur - 2 * FPS, dur], [0.7, 1, 1, 0], clamp)} />
    </AbsoluteFill>
  );
};

// ---------- capa 1080x1920 (Reels). O essencial fica no miolo 3:4 (y 240 a 1680), que aparece na grade.
const Num: React.FC<{ v: string; r: string }> = ({ v, r }) => (
  <div style={{ flex: 1, textAlign: "center", padding: "22px 0", borderRadius: 18, background: "rgba(60,224,30,0.08)", border: "2px solid rgba(60,224,30,0.35)" }}>
    <div style={{ ...TITULO, fontSize: 62, lineHeight: 1, color: "white" }}>{v}</div>
    <div style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 20, letterSpacing: 3, color: VERDE, marginTop: 10 }}>{r}</div>
  </div>
);
export const CapaEconomiaDia: React.FC = () => (
  <AbsoluteFill>
    <Fundo />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 900, overflow: "hidden", WebkitMaskImage: "linear-gradient(180deg, black 55%, transparent 100%)", maskImage: "linear-gradient(180deg, black 55%, transparent 100%)" }}>
      <Img src={staticFile("midia/ana-bracos-2.0.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 10%" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(11,11,12,0.5) 0%, rgba(11,11,12,0) 28%, rgba(11,11,12,0) 55%, rgba(11,11,12,0.8) 100%)" }} />
    </div>
    <div style={{ position: "absolute", left: 80, top: 640, background: VERDE, color: "#0B0B0C", ...TITULO, fontSize: 56, lineHeight: 1, padding: "14px 24px 8px", borderRadius: 12, transform: "rotate(-3deg)", boxShadow: "0 0 50px rgba(60,224,30,0.5)" }}>
      DIA 04/12
    </div>
    <div style={{ position: "absolute", left: 80, right: 60, top: 760, ...TITULO, lineHeight: 1 }}>
      <div style={{ fontSize: 74, color: "white", whiteSpace: "nowrap" }}>O MÊS MAL COMEÇOU</div>
      <div style={{ fontSize: 158, letterSpacing: -3, whiteSpace: "nowrap", ...textoDegrade, filter: "drop-shadow(0 0 40px rgba(60,224,30,0.45))" }}>50 HORAS</div>
      <div style={{ fontSize: 96, color: "white", whiteSpace: "nowrap" }}>ECONOMIZADAS</div>
    </div>
    <div style={{ position: "absolute", left: 80, top: 1135, fontFamily: fonteMono, fontWeight: 700, fontSize: 30, letterSpacing: 5, color: CINZA }}>
      EM 4 DIAS · COM AGENTES DE IA
    </div>
    <div style={{ position: "absolute", left: 80, right: 80, top: 1230, display: "flex", gap: 20 }}>
      <Num v="40" r="TAREFAS" />
      <Num v="98%" r="ECONOMIA" />
      <Num v="41,8x" r="PRODUTIVO" />
    </div>
    <div style={{ position: "absolute", left: 80, right: 80, top: 1460, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <Img src={staticFile("midia/logo-agentic-office.png")} style={{ width: 380 }} />
      <Img src={staticFile("midia/logo-simpli-fundo-escuro.png")} style={{ height: 70 }} />
    </div>
  </AbsoluteFill>
);
