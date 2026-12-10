import type React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { VERDE } from "../../manuais simplí/agentic-office/edicao/src/fonte";

// Celulares para o passo a passo "Simplí CRM na tela inicial" (Android/Chrome e iPhone/Safari).
// Interfaces simplificadas do navegador; coordenadas internas em pixels de tela (390x844).

export const CEL_L = 390;
export const CEL_A = 844;
const BORDA = 14;
const FONTE = "'Helvetica Neue', Helvetica, Arial, sans-serif";
const LUZ = "#22C55E";

export const Moldura: React.FC<{ readonly x: number; readonly y: number; readonly children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: CEL_L + 2 * BORDA, height: CEL_A + 2 * BORDA, borderRadius: 60, background: "#111", padding: BORDA, boxSizing: "border-box", boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 0 2px #2A2F2B" }}>
    <div style={{ position: "relative", width: CEL_L, height: CEL_A, borderRadius: 46, overflow: "hidden", background: "#FFFFFF", fontFamily: FONTE }}>{children}</div>
  </div>
);

const Status: React.FC<{ readonly claro?: boolean }> = ({ claro }) => (
  <div style={{ height: 44, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px", fontSize: 15, fontWeight: 600, color: claro ? "#FFFFFF" : "#111" }}>
    <span>9:41</span>
    <span style={{ letterSpacing: 2 }}>▮▮▮ ◔</span>
  </div>
);

// página do CRM aberta no celular
const Pagina: React.FC = () => (
  <div style={{ flex: 1, background: "#F6F8F7", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 70 }}>
    <Img src={staticFile("midia/logo-simpli-crm-claro.png")} style={{ width: 210 }} />
    <div style={{ width: 300, marginTop: 40, background: "#FFFFFF", borderRadius: 16, border: "1px solid #E8ECEF", padding: 22, boxSizing: "border-box" }}>
      {["E-mail", "Senha"].map((r) => (
        <div key={r} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{r}</div>
          <div style={{ height: 40, borderRadius: 8, border: "1px solid #E8ECEF" }} />
        </div>
      ))}
      <div style={{ height: 42, borderRadius: 8, marginTop: 10, background: "linear-gradient(90deg, #10B981, #064E3B 50%, #000)", color: "#FFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 600 }}>Entrar</div>
    </div>
  </div>
);

const luz = (sim?: boolean): React.CSSProperties => (sim ? { background: "#DCFCE7", boxShadow: `inset 0 0 0 3px ${LUZ}`, fontWeight: 700 } : {});

// ---------- Android: Chrome com o menu dos três pontos
export const PONTOS: [number, number] = [366, 72];
export const ITEM_ADICIONAR: [number, number] = [260, 382];
export const ITEM_INSTALAR: [number, number] = [260, 426];
const MENU_CHROME = ["Nova guia", "Nova guia anônima", "Histórico", "Downloads", "Favoritos", "Compartilhar...", "Adicionar à tela inicial", "Instalar app", "Configurações"];
export const AndroidChrome: React.FC<{ readonly menu?: boolean; readonly acesa?: string }> = ({ menu, acesa }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <Status />
    <div style={{ height: 56, display: "flex", alignItems: "center", gap: 10, padding: "0 12px", borderBottom: "1px solid #E5E7EB" }}>
      <span style={{ fontSize: 20, color: "#5F6368" }}>⌂</span>
      <div style={{ flex: 1, height: 40, borderRadius: 20, background: "#F1F3F4", display: "flex", alignItems: "center", padding: "0 14px", fontSize: 15, color: "#202124" }}>🔒 crm.simpli.ia.br</div>
      <span style={{ width: 22, height: 22, border: "2px solid #5F6368", borderRadius: 5, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#5F6368" }}>1</span>
      <span style={{ fontSize: 26, fontWeight: 900, color: "#5F6368", width: 14, textAlign: "center" }}>⋮</span>
    </div>
    <Pagina />
    {menu ? (
      <div style={{ position: "absolute", right: 8, top: 50, width: 250, background: "#FFFFFF", borderRadius: 8, boxShadow: "0 8px 30px rgba(0,0,0,0.3)", padding: "6px 0", fontSize: 16, color: "#202124" }}>
        <div style={{ display: "flex", justifyContent: "space-around", padding: "8px 0 10px", color: "#5F6368", fontSize: 18, borderBottom: "1px solid #E5E7EB" }}>
          <span>→</span><span>☆</span><span>⤓</span><span>ⓘ</span><span>↻</span>
        </div>
        {MENU_CHROME.map((t) => (
          <div key={t} style={{ height: 44, display: "flex", alignItems: "center", padding: "0 18px", ...luz(acesa === t) }}>{t}</div>
        ))}
      </div>
    ) : null}
  </div>
);

// ---------- iPhone: Safari com Compartilhar
export const COMPARTILHAR: [number, number] = [195, 803];
export const ITEM_TELA_INICIO: [number, number] = [195, 650];
const FOLHA = ["Copiar", "Adicionar à Lista de Leitura", "Adicionar aos Favoritos", "Adicionar à Tela de Início", "Buscar na Página"];
export const IphoneSafari: React.FC<{ readonly folha?: number; readonly acesa?: boolean }> = ({ folha = 0, acesa }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
    <Status />
    <Pagina />
    <div style={{ background: "#F7F7F7", borderTop: "1px solid #E5E7EB", padding: "10px 16px 26px" }}>
      <div style={{ height: 42, borderRadius: 12, background: "#FFFFFF", boxShadow: "0 1px 4px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: "#111" }}>crm.simpli.ia.br</div>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 18px 0", fontSize: 24, color: "#007AFF" }}>
        <span>‹</span><span style={{ color: "#BBB" }}>›</span>
        <svg width={26} height={30} viewBox="0 0 24 28" fill="none" stroke="#007AFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v15M7 7l5-5 5 5M5 12H3v14h18V12h-2" /></svg>
        <span>▭</span><span>⧉</span>
      </div>
    </div>
    {folha > 0 ? (
      <>
        <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.3 * folha})` }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 470, transform: `translateY(${(1 - folha) * 470}px)`, background: "#F2F2F7", borderRadius: "16px 16px 0 0", padding: "16px 14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#FFFFFF", borderRadius: 12, padding: 10, marginBottom: 14 }}>
            <Img src={staticFile("midia/ico-simpli.png")} style={{ width: 44, height: 44, borderRadius: 10, background: "#0B0B0C" }} />
            <div><div style={{ fontSize: 15, fontWeight: 600 }}>Simplí CRM</div><div style={{ fontSize: 13, color: "#8E8E93" }}>crm.simpli.ia.br</div></div>
          </div>
          <div style={{ background: "#FFFFFF", borderRadius: 12, overflow: "hidden" }}>
            {FOLHA.map((t, i) => (
              <div key={t} style={{ height: 52, display: "flex", alignItems: "center", padding: "0 16px", fontSize: 16.5, borderTop: i ? "1px solid #E5E5EA" : "none", ...luz(acesa && t === "Adicionar à Tela de Início") }}>{t}</div>
            ))}
          </div>
        </div>
      </>
    ) : null}
  </div>
);

// ---------- tela inicial com o ícone do Simplí CRM
const CORES_APPS = ["#60A5FA", "#F59E0B", "#34D399", "#F87171", "#A78BFA", "#FBBF24", "#22D3EE", "#FB7185", "#4ADE80", "#818CF8", "#F472B6"];
export const TelaInicio: React.FC<{ readonly entra?: number }> = ({ entra = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - entra, fps, config: { damping: 12, stiffness: 140 } });
  return (
    <div style={{ height: "100%", background: "linear-gradient(160deg, #0F3D2E 0%, #0B0B0C 70%)" }}>
      <Status claro />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 64px)", justifyContent: "space-between", rowGap: 30, padding: "30px 28px" }}>
        {CORES_APPS.map((c) => <div key={c} style={{ width: 64, height: 64, borderRadius: 16, background: c, opacity: 0.55 }} />)}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `scale(${0.4 + 0.6 * s})`, opacity: s }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, overflow: "hidden", background: "#0B0B0C", boxShadow: `0 0 0 3px ${VERDE}, 0 0 30px rgba(60,224,30,0.7)` }}>
            <Img src={staticFile("midia/ico-simpli.png")} style={{ width: 64, height: 64, objectFit: "contain" }} />
          </div>
          <span style={{ fontSize: 12, color: "#FFFFFF", fontWeight: 600, whiteSpace: "nowrap" }}>Simplí CRM</span>
        </div>
      </div>
    </div>
  );
};

// toque do dedo: círculo que aperta e some
export const Toque: React.FC<{ readonly x: number; readonly y: number; readonly de: number }> = ({ x, y, de }) => {
  const frame = useCurrentFrame();
  const t = frame - de;
  if (t < -6 || t > 20) return null;
  const k = t < 0 ? 1 : 1 + t / 14;
  const o = t < 0 ? (t + 6) / 6 : 1 - t / 20;
  return <div style={{ position: "absolute", left: x - 26, top: y - 26, width: 52, height: 52, borderRadius: 26, background: "rgba(60,224,30,0.35)", border: `3px solid ${VERDE}`, transform: `scale(${k})`, opacity: o, zIndex: 10 }} />;
};
