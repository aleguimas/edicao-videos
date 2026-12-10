import type React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AZUL, COR, degrade, fontFamily, fonteMono, NAVY, NAVY_ESCURO, type Tema, TITULO, VERDE } from "./fonte";

export const k01 = (f: number, a: number, b: number, e: (t: number) => number = Easing.bezier(0.16, 1, 0.3, 1)) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });

// entra e sai: 0→1 nos primeiros quadros, 1→0 nos últimos
const entraSai = (f: number, dur: number, ent = 10, sai = 10) => Math.min(k01(f, 0, ent), 1 - k01(f, dur - sai, dur, Easing.in(Easing.cubic)));

const sombraTexto = "0 3px 18px rgba(3,8,20,0.85), 0 1px 3px rgba(3,8,20,0.9)";

// ---------- etiqueta mono com ponto colorido
export const Etiqueta: React.FC<{ readonly tema: Tema; readonly children: React.ReactNode; readonly tam?: number }> = ({ tema, children, tam = 24 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: fonteMono, fontWeight: 600, fontSize: tam, letterSpacing: 4, color: "white", textShadow: sombraTexto }}>
    <div style={{ width: tam * 0.5, height: tam * 0.5, borderRadius: "50%", background: COR[tema].forte, boxShadow: `0 0 14px ${COR[tema].forte}` }} />
    {children}
  </div>
);

// ---------- tarja com nome e cargo (canto inferior esquerdo)
export const Tarja: React.FC<{ readonly nome: string; readonly cargo: string; readonly empresa: string; readonly tema: Tema; readonly dur: number }> = ({ nome, cargo, empresa, tema, dur }) => {
  const f = useCurrentFrame();
  const v = entraSai(f, dur, 14, 12);
  const barra = k01(f, 0, 16);
  const texto = k01(f, 6, 22);
  return (
    <div style={{ position: "absolute", left: 90, bottom: 110, opacity: v, translate: `${(1 - v) * -40}px 0` }}>
      <div style={{ display: "flex", alignItems: "stretch", gap: 0, background: COR[tema].fundo, borderRadius: 14, overflow: "hidden", boxShadow: "0 18px 50px rgba(0,0,0,0.45)", clipPath: `inset(0 ${(1 - barra) * 100}% 0 0 round 14px)` }}>
        <div style={{ width: 10, background: COR[tema].degrade }} />
        <div style={{ padding: "20px 34px 22px 26px", opacity: texto }}>
          <div style={{ ...TITULO, fontSize: 46, color: "white", lineHeight: 1.05 }}>{nome}</div>
          <div style={{ display: "flex", gap: 14, marginTop: 8, fontFamily: fonteMono, fontWeight: 600, fontSize: 23, letterSpacing: 2 }}>
            <span style={{ color: COR[tema].forte }}>{cargo.toUpperCase()}</span>
            <span style={{ color: "rgba(255,255,255,0.55)" }}>·</span>
            <span style={{ color: "white" }}>{empresa.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- capítulo (canto superior esquerdo): parte + tema
export const Capitulo: React.FC<{ readonly parte: string; readonly titulo: string; readonly tema: Tema; readonly dur: number }> = ({ parte, titulo, tema, dur }) => {
  const f = useCurrentFrame();
  const v = entraSai(f, dur, 12, 8);
  const t = k01(f, 4, 18);
  return (
    <div style={{ position: "absolute", left: 90, top: 70, opacity: v }}>
      <Etiqueta tema={tema} tam={22}>
        {parte}
      </Etiqueta>
      <div style={{ overflow: "hidden", marginTop: 8 }}>
        <div style={{ ...TITULO, fontSize: 54, color: "white", letterSpacing: -1, textShadow: sombraTexto, translate: `0 ${(1 - t) * 70}px` }}>{titulo}</div>
      </div>
    </div>
  );
};

// ---------- etapas do processo da fábrica (canto superior direito)
export const ETAPAS = ["EXTRUSÃO", "IMPRESSÃO", "CORTE & SOLDA", "EXPEDIÇÃO"];
export const Processo: React.FC<{ readonly ativa: number; readonly dur: number }> = ({ ativa, dur }) => {
  const f = useCurrentFrame();
  const v = entraSai(f, dur, 12, 8);
  return (
    <div style={{ position: "absolute", right: 90, top: 82, display: "flex", alignItems: "center", gap: 10, opacity: v }}>
      {ETAPAS.map((e, i) => {
        const on = i === ativa;
        const feito = i < ativa;
        const s = on ? 1 + 0.08 * (1 - k01(f, 6, 20)) : 1;
        return (
          <div key={e} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                fontFamily: fonteMono,
                fontWeight: 700,
                fontSize: 19,
                letterSpacing: 2,
                padding: "10px 16px",
                borderRadius: 999,
                color: on ? NAVY_ESCURO : "white",
                background: on ? AZUL : feito ? "rgba(1,151,254,0.28)" : "rgba(9,30,56,0.78)",
                border: `1px solid ${on ? AZUL : "rgba(124,200,255,0.35)"}`,
                boxShadow: on ? `0 0 24px rgba(1,151,254,0.6)` : "none",
                scale: String(s),
              }}
            >
              {String(i + 1).padStart(2, "0")} {e}
            </div>
            {i < ETAPAS.length - 1 && <div style={{ width: 18, height: 2, background: feito ? AZUL : "rgba(255,255,255,0.35)" }} />}
          </div>
        );
      })}
    </div>
  );
};

// ---------- número grande que conta até o valor (lado direito)
export const Numero: React.FC<{
  readonly valor: number;
  readonly prefixo?: string;
  readonly sufixo?: string;
  readonly antes?: string;
  readonly legenda: string;
  readonly tema: Tema;
  readonly dur: number;
  readonly casas?: number;
  readonly lado?: "dir" | "esq";
}> = ({ valor, prefixo = "", sufixo = "", antes, legenda, tema, dur, casas = 0, lado = "dir" }) => {
  const f = useCurrentFrame();
  const v = entraSai(f, dur, 10, 10);
  const conta = k01(f, 4, 34, Easing.out(Easing.cubic));
  const n = (valor * conta).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: lado === "dir" ? "linear-gradient(270deg, rgba(5,12,28,0.82) 0%, rgba(5,12,28,0.5) 34%, transparent 58%)" : "linear-gradient(90deg, rgba(5,12,28,0.82) 0%, rgba(5,12,28,0.5) 34%, transparent 58%)",
          opacity: v,
        }}
      />
      <div style={{ position: "absolute", [lado === "dir" ? "right" : "left"]: 110, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: lado === "dir" ? "flex-end" : "flex-start", opacity: v, translate: `0 ${(1 - v) * 30}px` }}>
        {antes && <div style={{ fontFamily: fonteMono, fontWeight: 600, fontSize: 30, letterSpacing: 4, color: "white", textShadow: sombraTexto, marginBottom: 6 }}>{antes}</div>}
        <div style={{ ...TITULO, fontSize: 210, lineHeight: 1, letterSpacing: -6, ...degrade(tema), filter: "drop-shadow(0 8px 30px rgba(0,0,0,0.5))" }}>
          {prefixo}
          {n}
          {sufixo}
        </div>
        <div style={{ ...TITULO, fontSize: 46, color: "white", textShadow: sombraTexto, marginTop: 4, maxWidth: 720, textAlign: lado === "dir" ? "right" : "left", lineHeight: 1.08 }}>{legenda}</div>
      </div>
    </>
  );
};

// ---------- frase em destaque (parte de baixo): linha branca + linha em degradê que bate quando é dita
export const Frase: React.FC<{ readonly l1: string; readonly l2: string; readonly em2: number; readonly tema: Tema; readonly dur: number }> = ({ l1, l2, em2, tema, dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = entraSai(f, dur, 10, 10);
  const a = k01(f, 0, 12);
  const b = spring({ frame: f - em2, fps, config: { damping: 11, stiffness: 160 } });
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 420, background: "linear-gradient(0deg, rgba(4,10,24,0.85), transparent)", opacity: v }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 96, display: "flex", flexDirection: "column", alignItems: "center", opacity: v, ...TITULO, textTransform: "uppercase", letterSpacing: -2, lineHeight: 1 }}>
        <div style={{ fontSize: 62, color: "white", textShadow: sombraTexto, opacity: a, translate: `0 ${(1 - a) * 24}px` }}>{l1}</div>
        <div style={{ fontSize: 96, marginTop: 8, ...degrade(tema), opacity: f >= em2 ? 1 : 0, scale: String(0.6 + 0.4 * b) }}>{l2}</div>
      </div>
    </>
  );
};

// ---------- gancho: linha mono, palavra riscada e palavra em degradê que bate no lugar
export const Gancho: React.FC<{
  readonly topo: string;
  readonly riscada?: string;
  readonly destaque: string;
  readonly fim?: string;
  readonly emRiscada?: number;
  readonly emDestaque: number;
  readonly emFim?: number;
  readonly tema: Tema;
  readonly dur: number;
}> = ({ topo, riscada, destaque, fim, emRiscada = 0, emDestaque, emFim, tema, dur }) => {
  const f = useCurrentFrame();
  const v = entraSai(f, dur, 6, 8);
  const risco = k01(f, emDestaque - 6, emDestaque + 2);
  const batida = interpolate(f, [emDestaque, emDestaque + 4, emDestaque + 12], [0.4, 1.16, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tremida = f >= emDestaque && f < emDestaque + 8 ? Math.sin(f * 2.4) * 9 * (1 - (f - emDestaque) / 8) : 0;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(4,10,24,0.78) 0%, rgba(4,10,24,0.45) 50%, rgba(4,10,24,0.15) 80%)", opacity: v }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: v, translate: `${tremida}px 0`, ...TITULO, textTransform: "uppercase", letterSpacing: -3, lineHeight: 0.98 }}>
        <div style={{ fontFamily: fonteMono, fontWeight: 600, fontSize: 36, letterSpacing: 8, color: "white", textShadow: sombraTexto, marginBottom: 18, opacity: k01(f, 0, 8) }}>{topo}</div>
        {riscada && (
          <div style={{ position: "relative", fontSize: 120, color: risco > 0.5 ? "#7D8AA8" : "white", textShadow: sombraTexto, opacity: k01(f, emRiscada, emRiscada + 8) }}>
            {riscada}
            <div style={{ position: "absolute", left: -12, top: "47%", height: 14, borderRadius: 7, width: `calc(${risco * 100}% + 24px)`, background: tema === "sb" ? AZUL : VERDE }} />
          </div>
        )}
        <div style={{ fontSize: 170, ...degrade(tema), opacity: f >= emDestaque ? 1 : 0, scale: String(batida), marginTop: 4 }}>{destaque}</div>
        {fim && <div style={{ fontSize: 74, color: "white", textShadow: sombraTexto, marginTop: 10, opacity: k01(f, emFim ?? emDestaque, (emFim ?? emDestaque) + 10) }}>{fim}</div>}
      </div>
    </>
  );
};

// ---------- fundo animado: faixas de filme plástico atravessando a tela
export const FundoFilme: React.FC<{ readonly tema: Tema }> = ({ tema }) => {
  const f = useCurrentFrame();
  const base = tema === "sb" ? `radial-gradient(ellipse at 50% 45%, ${NAVY} 0%, ${NAVY_ESCURO} 60%, #04101F 100%)` : "radial-gradient(ellipse at 50% 45%, #14201A 0%, #0B0B0C 65%, #050505 100%)";
  const cor = tema === "sb" ? "124,200,255" : "60,224,30";
  return (
    <div style={{ position: "absolute", inset: 0, background: base, overflow: "hidden" }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: -400,
            right: -400,
            top: 120 + i * 190 + Math.sin((f + i * 40) / 45) * 30,
            height: 70 + i * 18,
            background: `linear-gradient(90deg, transparent, rgba(${cor},${0.05 + (i % 2) * 0.04}) 30%, rgba(255,255,255,0.07) 50%, rgba(${cor},0.05) 70%, transparent)`,
            rotate: `${-8 + i * 3}deg`,
            translate: `${((f * (1.2 + i * 0.4)) % 800) - 400}px 0`,
            filter: "blur(2px)",
          }}
        />
      ))}
    </div>
  );
};

// ---------- cartela entre as partes
export const Cartela: React.FC<{ readonly etiqueta: string; readonly l1: string; readonly l2: string; readonly sub: string; readonly tema: Tema; readonly dur: number }> = ({ etiqueta, l1, l2, sub, tema, dur }) => {
  const f = useCurrentFrame();
  const sai = 1 - k01(f, dur - 8, dur, Easing.in(Easing.cubic));
  const a = k01(f, 2, 16);
  const b = k01(f, 8, 22);
  const c = k01(f, 18, 32);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <FundoFilme tema={tema} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: sai, scale: String(1 + (1 - sai) * 0.05) }}>
        <div style={{ opacity: a }}>
          <Etiqueta tema={tema} tam={26}>
            {etiqueta}
          </Etiqueta>
        </div>
        <div style={{ ...TITULO, fontSize: 104, color: "white", letterSpacing: -3, marginTop: 26, opacity: a, translate: `0 ${(1 - a) * 40}px` }}>{l1}</div>
        <div style={{ ...TITULO, fontSize: 104, letterSpacing: -3, ...degrade(tema), opacity: b, translate: `0 ${(1 - b) * 40}px` }}>{l2}</div>
        <div style={{ fontFamily, fontWeight: 600, fontSize: 36, color: "rgba(255,255,255,0.8)", marginTop: 30, opacity: c }}>{sub}</div>
      </div>
    </div>
  );
};

// ---------- selo "SB PLAST + Simplí CRM"
export const Parceria: React.FC<{ readonly tam?: number; readonly de?: number }> = ({ tam = 1, de = 0 }) => {
  const f = useCurrentFrame() - de;
  const a = k01(f, 0, 14);
  const b = k01(f, 8, 22);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 36 * tam }}>
      <Img src={staticFile("midia/logo/logo-completa.png")} style={{ width: 230 * tam, opacity: a, translate: `${(1 - a) * -30}px 0` }} />
      <div style={{ ...TITULO, fontSize: 64 * tam, color: "white", opacity: b }}>+</div>
      <Img src={staticFile("midia/logo-simpli-crm.png")} style={{ width: 400 * tam, opacity: b, translate: `${(1 - b) * 30}px 0` }} />
    </div>
  );
};

// ---------- notificação de celular (alerta do Simplí CRM)
export const Notificacao: React.FC<{ readonly titulo: string; readonly texto: string; readonly hora: string; readonly de: number }> = ({ titulo, texto, hora, de }) => {
  const f = useCurrentFrame() - de;
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 15, stiffness: 140 } });
  return (
    <div
      style={{
        width: 740,
        padding: "20px 24px",
        borderRadius: 26,
        background: "rgba(245,247,250,0.94)",
        boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
        display: "flex",
        gap: 18,
        alignItems: "flex-start",
        opacity: f < 0 ? 0 : 1,
        translate: `0 ${(1 - s) * -90}px`,
        scale: String(0.9 + 0.1 * s),
      }}
    >
      <Img src={staticFile("midia/ico-simpli.png")} style={{ width: 62, height: 62, borderRadius: 14, background: "#0B0B0C" }} />
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily, fontWeight: 700, fontSize: 22, color: "#5A6270" }}>
          <span>SIMPLÍ CRM</span>
          <span style={{ fontWeight: 500 }}>{hora}</span>
        </div>
        <div style={{ fontFamily, fontWeight: 800, fontSize: 28, color: "#0B0B0C", marginTop: 4 }}>{titulo}</div>
        <div style={{ fontFamily, fontWeight: 500, fontSize: 25, color: "#2B313A", marginTop: 4, lineHeight: 1.25 }}>{texto}</div>
      </div>
    </div>
  );
};

// ---------- cartão do painel "Aguardando humano"
export const CardAguardando: React.FC<{ readonly de: number }> = ({ de }) => {
  const f = useCurrentFrame() - de;
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 15, stiffness: 130 } });
  const pisca = 0.55 + 0.45 * Math.abs(Math.sin(f / 9));
  const linhas = [
    { nome: "Cliente novo · WhatsApp", tag: "AGUARDANDO HUMANO", cor: "#FF4D4F" },
    { nome: "Padaria · Instagram", tag: "IA ATENDENDO", cor: VERDE },
    { nome: "Lavanderia · WhatsApp", tag: "IA ATENDENDO", cor: VERDE },
  ];
  return (
    <div style={{ width: 620, borderRadius: 22, background: "rgba(14,16,18,0.94)", border: "1px solid rgba(60,224,30,0.35)", padding: 26, boxShadow: "0 24px 60px rgba(0,0,0,0.5)", opacity: f < 0 ? 0 : 1, translate: `${(1 - s) * 80}px 0` }}>
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ flex: 1, borderRadius: 14, background: "rgba(60,224,30,0.12)", padding: "16px 18px" }}>
          <div style={{ fontFamily: fonteMono, fontSize: 17, letterSpacing: 2, color: VERDE }}>IA ATENDENDO</div>
          <div style={{ ...TITULO, fontSize: 54, color: "white" }}>5</div>
        </div>
        <div style={{ flex: 1, borderRadius: 14, background: "rgba(255,77,79,0.14)", border: "1px solid rgba(255,77,79,0.6)", padding: "16px 18px" }}>
          <div style={{ fontFamily: fonteMono, fontSize: 17, letterSpacing: 2, color: "#FF7A7C" }}>AGUARDANDO HUMANO</div>
          <div style={{ ...TITULO, fontSize: 54, color: "white" }}>{f > 20 ? 1 : 0}</div>
        </div>
      </div>
      {linhas.map((l, i) => (
        <div key={l.nome} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, padding: "14px 16px", borderRadius: 12, background: "rgba(255,255,255,0.05)", opacity: k01(f, 8 + i * 5, 18 + i * 5) }}>
          <span style={{ fontFamily, fontWeight: 600, fontSize: 24, color: "white" }}>{l.nome}</span>
          <span style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 15, letterSpacing: 1.5, color: l.cor, border: `1px solid ${l.cor}`, borderRadius: 999, padding: "5px 11px", opacity: i === 0 ? pisca : 1 }}>{l.tag}</span>
        </div>
      ))}
    </div>
  );
};

// ---------- clarão branco curto nas trocas de capítulo
export const Clarao: React.FC<{ readonly dur?: number }> = ({ dur = 8 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", inset: 0, background: "white", opacity: interpolate(f, [0, 2, dur], [0, 0.55, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />;
};

// ---------- legenda (só nos trechos de voz distante)
export const Legenda: React.FC<{ readonly texto: string }> = ({ texto }) => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, display: "flex", justifyContent: "center" }}>
    <div style={{ fontFamily, fontWeight: 700, fontSize: 40, color: "white", background: "rgba(5,8,14,0.78)", borderRadius: 12, padding: "10px 26px", maxWidth: 1400, textAlign: "center" }}>{texto}</div>
  </div>
);
