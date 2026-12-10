import type React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { caminho, Cursor, rota } from "../agentic/App";
import { TarjaAna } from "../ana/Ana";
import { type Cena, marca } from "../ana/voz";
import { Moldura } from "../crm/Celular";
import { CenaCrm, CENTRO, J } from "../crm/Cenas";
import { Foco, fixo, Tarja, Troca } from "../crm/Cenas2";
import { MARCOS, TelaKanban } from "../crm/TelasEntrada";
import { CINZA, fontFamily, textoDegrade, TITULO, VERDE } from "../fonte";
import { Etiqueta, FotoAna, Surge } from "../verbas/Montagem";
import {
  type Detectado,
  DETECTADOS,
  type Editor,
  EditorPopup,
  ModalInstalar,
  ModalNovoSite,
  POPUP,
  POPUP_BANHEIRO,
  POPUPS_LOJA,
  posicaoBloco,
  SITE,
  SITES,
  SiteCelular,
  TelaCardProsp,
  TelaDetectados,
  TelaFormCriados,
  TelaMetricas,
  TelaPopups,
  TelaSdr,
  TelaSiteLoja,
  TelaSites,
  WhatsCelular,
} from "./Telas";

type P = { readonly c: Cena };
const k01 = (frame: number, a: number, b: number) => interpolate(frame, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const digita = (texto: string, frame: number, de: number, porFrame = 1.6) => texto.slice(0, Math.max(0, Math.floor((frame - de) * porFrame)));
// valor que muda por etapas, com transição suave (rolagem de tela)
const etapas = (frame: number, pontos: readonly (readonly [number, number])[], dur = 14) => {
  let v = pontos[0][1];
  for (let i = 1; i < pontos.length; i++) {
    const [f, alvo] = pontos[i];
    v = interpolate(frame, [f, f + dur], [v, alvo], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  }
  return v;
};
// o último marco já alcançado (para escolher realce/estado pela fala)
const ultimo = <T,>(frame: number, pontos: readonly (readonly [number, T])[], inicial: T): T => pontos.reduce((v, [f, x]) => (frame >= f ? x : v), inicial);

// ponto do editor (coordenadas da tela do CRM): coluna esquerda e prévia
const ED_Y = 30 + 66 + 20;
const edY = (bloco: string, rolagem: number, dy = 0, form = false) => ED_Y + posicaoBloco(bloco, form) - rolagem + dy;
const ED_X = 560;
const PREVIA_X = 1118;

const Cartao: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly de: number; readonly borda?: string; readonly children: React.ReactNode }> = ({ x, y, w, h, de, borda = "#2A2F2B", children }) => (
  <Surge de={de} style={{ left: x, top: y }}>
    <div style={{ width: w, height: h, boxSizing: "border-box", padding: "46px 50px", borderRadius: 22, background: "#141815", border: `1px solid ${borda}` }}>{children}</div>
  </Surge>
);
const Grande: React.FC<{ readonly t: string; readonly tam?: number; readonly degrade?: boolean }> = ({ t, tam = 76, degrade }) => <div style={{ ...TITULO, fontSize: tam, lineHeight: 1.08, color: "white", ...(degrade ? textoDegrade : {}) }}>{t}</div>;
const Sub: React.FC<{ readonly t: string; readonly tam?: number }> = ({ t, tam = 32 }) => <div style={{ fontFamily, fontWeight: 600, fontSize: tam, color: CINZA, marginTop: 12, lineHeight: 1.3 }}>{t}</div>;

// ---------- abertura
export const Abertura1: React.FC<P> = ({ c }) => {
  const m = (p: string) => marca(c.fala, p);
  return (
    <>
      <Surge de={m("site") - 4} style={{ left: 0, right: 0, top: 110, textAlign: "center" }}>
        <div style={{ ...TITULO, fontSize: 66, color: "white" }}>O SITE RECEBE VISITA TODO DIA</div>
      </Surge>
      <Cartao x={170} y={270} w={760} h={540} de={m("olha") - 4}>
        <Etiqueta>O VISITANTE</Etiqueta>
        <div style={{ ...TITULO, fontSize: 88, marginTop: 14, ...textoDegrade }}>vai embora</div>
        <Sub t="olha os produtos, lê sobre os serviços" />
        <Surge de={m("nome") - 4} style={{ left: 50, top: 380 }}><div style={{ ...TITULO, fontSize: 42, color: "#FF8A80" }}>sem deixar nem um nome</div></Surge>
      </Cartao>
      <Cartao x={990} y={270} w={760} h={540} de={m("formulario") - 4}>
        <Etiqueta>O FORMULÁRIO</Etiqueta>
        <div style={{ ...TITULO, fontSize: 88, marginTop: 14, ...textoDegrade }}>cai no e-mail</div>
        <Sub t="numa caixa que ninguém acompanha" />
        <Surge de={m("tempo") - 6} style={{ left: 50, top: 380 }}><div style={{ ...TITULO, fontSize: 42, color: "#FF8A80" }}>ninguém olha a tempo</div></Surge>
      </Cartao>
    </>
  );
};

export const Abertura2: React.FC<P> = ({ c }) => {
  const m = (p: string) => marca(c.fala, p);
  return (
    <>
      <FotoAna arquivo="ana-verde.jpg" x={120} dur={c.dur} />
      <Sequence from={m("Ana") - 4} layout="none">
        <TarjaAna x={940} y={150} />
      </Sequence>
      <Surge de={m("Prospeccao") - 6} style={{ left: 940, top: 370 }}>
        <Etiqueta>SIMPLÍ CRM</Etiqueta>
        <div style={{ ...TITULO, fontSize: 92, lineHeight: 1.05, color: "white", marginTop: 10 }}>PROSPECÇÃO</div>
      </Surge>
      <Surge de={m("visitante") - 4} style={{ left: 940, top: 540 }}>
        <div style={{ fontFamily, fontWeight: 600, fontSize: 38, color: CINZA }}>visitante do site vira</div>
        <div style={{ ...TITULO, fontSize: 60, ...textoDegrade }}>lead no funil</div>
      </Surge>
      {(["nome", "WhatsApp", "origem"] as const).map((p, i) => (
        <Surge key={p} de={m(p) - 3} style={{ left: 940 + [0, 190, 470][i], top: 720 }}>
          <div style={{ fontFamily, fontWeight: 700, fontSize: 30, color: "#0B0B0C", background: VERDE, borderRadius: 999, padding: "8px 24px" }}>{["nome", "WhatsApp", "origem"][i]}</div>
        </Surge>
      ))}
    </>
  );
};

// ---------- visão geral
export const Visao1: React.FC<P> = ({ c }) => {
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const fontes = [
    ["popups", "POPUPS"],
    ["formularios", "FORMULÁRIOS CRIADOS"],
    ["tem", "FORMULÁRIOS DO SITE"],
  ] as const;
  return (
    <>
      <Cartao x={110} y={360} w={430} h={300} de={m("script") - 4} borda={VERDE}>
        <Etiqueta>UMA VEZ</Etiqueta>
        <Grande t="SCRIPT" tam={70} />
        <Sub t="instalado no site" />
      </Cartao>
      {fontes.map(([p, t], i) => (
        <Surge key={t} de={m(p) - 4} style={{ left: 650, top: 250 + i * 200 }}>
          <div style={{ width: 560, height: 150, boxSizing: "border-box", padding: "0 36px", display: "flex", alignItems: "center", borderRadius: 18, background: "#141815", border: "1px solid #2A2F2B" }}>
            <div style={{ ...TITULO, fontSize: 40, color: "white" }}>{t}</div>
          </div>
        </Surge>
      ))}
      <Surge de={m("funil") - 4} style={{ left: 1320, top: 330 }}>
        <div style={{ width: 490, height: 360, boxSizing: "border-box", padding: "44px 44px", borderRadius: 22, background: "#141815", border: `1px solid ${VERDE}` }}>
          <Etiqueta>CADA LEAD</Etiqueta>
          {(["funil", "etapa", "tag"] as const).map((p, i) => (
            <Surge key={p} de={m(p) - 3} style={{ left: 44, top: 100 + i * 76 }}>
              <div style={{ ...TITULO, fontSize: 50, color: i === 2 ? undefined : "white", ...(i === 2 ? textoDegrade : {}) }}>{["FUNIL", "ETAPA", "TAG DE ORIGEM"][i]}</div>
            </Surge>
          ))}
        </div>
      </Surge>
      <Surge de={m("popups") + 2} style={{ left: 575, top: 498 }}><div style={{ ...TITULO, fontSize: 60, color: VERDE }}>→</div></Surge>
      <Surge de={m("funil") - 6} style={{ left: 1235, top: 470 }}><div style={{ ...TITULO, fontSize: 60, color: VERDE }}>→</div></Surge>
    </>
  );
};

const ABAS_X = [392, 647, 902, 1157, 1412];
export const Visao2: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const abas = ["Metricas", "SDR", "Popups", "Formularios", "Sites"];
  const marcos = abas.map((a) => m(a));
  const aba = ultimo<string | undefined>(frame, [[marcos[0] - 3, "Métricas"], [marcos[1] - 3, "SDR"], [marcos[2] - 3, "Popups"], [marcos[3] - 3, "Formulários"], [marcos[4] - 3, "Sites"]], undefined);
  const menu = frame < marcos[0] - 3;
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("menu"), 1.7, 160, 460), Foco(marcos[0], 1.25, 900, 260), Foco(m("comeca"), 1.6, 1300, 200)], c.dur)}
      fora={<Cursor pontos={caminho([700, 600], [[m("menu"), ...J(100, 466)], ...marcos.map((f, i) => [f, ...J(ABAS_X[i], 151)] as const)])} />}
    >
      <TelaMetricas realceMenu={menu} realceAba={aba ?? undefined} />
      <Tarja de={m("Admin") - 4} ate={marcos[0] - 6} x={960} y={880}>SÓ ADMIN E GESTOR</Tarja>
    </CenaCrm>
  );
};

export const Visao3: React.FC<P> = ({ c }) => {
  const m = (p: string) => marca(c.fala, p);
  return (
    <>
      <Cartao x={170} y={250} w={760} h={400} de={m("Loja") - 4}>
        <Etiqueta>A EMPRESA</Etiqueta>
        <div style={{ ...TITULO, fontSize: 76, color: "white", marginTop: 16 }}>LOJA MODELO</div>
        <Sub t="materiais de construção" />
      </Cartao>
      <Cartao x={990} y={250} w={760} h={400} de={m("Marcos") - 4} borda={VERDE}>
        <Etiqueta>O VISITANTE</Etiqueta>
        <div style={{ ...TITULO, fontSize: 76, color: "white", marginTop: 16 }}>MARCOS</div>
        <Sub t="procurando ideias para o banheiro" />
      </Cartao>
      <Surge de={m("chegar") - 4} style={{ left: 0, right: 0, top: 720, textAlign: "center" }}>
        <div style={{ fontFamily, fontWeight: 600, fontSize: 38, color: CINZA }}>acabou de chegar ao site da loja</div>
      </Surge>
    </>
  );
};

// ---------- capítulo 1: Sites e script
export const Cap11: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const abre = m("Novo") + 4;
  const nome = digita("Loja Modelo", frame, m("nome") + 2, 0.7);
  const dom = digita("lojamodelo.com.br, loja.lojamodelo.com.br", frame, m("dominios"), 1.2);
  const r = ultimo<string | undefined>(frame, [[m("nome"), "nome"], [m("dominios") - 4, "dominios"], [m("branco") - 14, "aviso"]], undefined);
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("Sites"), 1.3, 1350, 200), Foco(abre + 6, 1.45, 800, 400), Foco(m("branco") - 10, 1.9, 760, 520)], c.dur)}
      fora={<Cursor pontos={caminho([800, 600], [[m("Sites"), ...J(1412, 151)], [m("Novo"), ...J(1480, 215)], [m("nome"), ...J(760, 336)], [m("dominios"), ...J(760, 420)]])} cliques={[m("Sites"), m("Novo")]} />}
    >
      <TelaSites sites={[]} realceAba={frame < abre ? "Sites" : undefined} sobre={frame >= abre ? <ModalNovoSite nome={nome} dominios={dom} realce={r} /> : null} />
      <Tarja de={m("branco") - 6} x={960} y={880}>NÃO DEIXE EM BRANCO</Tarja>
    </CenaCrm>
  );
};

export const Cap12: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const abre = m("salvar") + 6;
  const r = ultimo<string | undefined>(frame, [[m("codigo") - 4, "codigo"], [m("copiar") - 4, "copiar"], [m("head") - 10, "head"]], undefined);
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("Instalar"), 1.35, 800, 420), Foco(m("codigo"), 1.75, 800, 340), Foco(m("head") - 8, 1.6, 800, 390)], c.dur)}
      fora={<Cursor pontos={caminho([900, 700], [[m("salvar"), ...J(940, 550)], [m("copiar"), ...J(1112, 330)]])} cliques={[m("salvar"), m("copiar") + 4]} />}
    >
      <TelaSites sobre={frame < abre ? <ModalNovoSite nome="Loja Modelo" dominios="lojamodelo.com.br, loja.lojamodelo.com.br" realce="salvar" /> : <ModalInstalar realce={r} />} />
      <Tarja de={m("copiar") + 8} ate={m("head") - 8} x={960} y={880}>COPIADO!</Tarja>
      <Tarja de={m("head") - 4} x={960} y={880}>DENTRO DO &lt;HEAD&gt;, EM TODAS AS PÁGINAS</Tarja>
    </CenaCrm>
  );
};

export const Cap13: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const gtm = m("Google") + 4;
  const passo = ultimo(frame, [[m("tag") - 4, 0], [m("acionador") - 4, 2], [m("publicar") - 4, 3]], -1);
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("Google"), 1.5, 900, 190), Foco(m("passo"), 1.55, 800, 440)], c.dur)}
      fora={<Cursor pontos={caminho([900, 600], [[m("Google"), ...J(960, 200)]])} cliques={[m("Google")]} />}
    >
      <TelaSites sobre={<ModalInstalar gtm={frame >= gtm} passo={passo} realce={frame < gtm ? "aba-gtm" : undefined} />} />
      <Tarja de={m("publicar", 1) - 4} x={960} y={880}>SEM PUBLICAR, NÃO VALE NO SITE</Tarja>
    </CenaCrm>
  );
};

export const Cap14: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const pausa = m("pausado") - 2;
  const r = ultimo<string | undefined>(frame, [[m("chave") - 4, "chave0"], [m("instalar") - 4, "instalar"], [m("pausar") - 4, "pausar"], [m("editar") - 4, "editar"], [m("excluir") - 4, "excluir"], [pausa, "pausar"]], undefined);
  const sites = SITES.map((s, i) => (i === 0 ? { ...s, pausado: frame >= pausa } : s));
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("chave"), 1.5, 650, 300), Foco(m("instalar"), 1.6, 1250, 300)], c.dur)}
      fora={<Cursor pontos={caminho([900, 600], [[m("instalar"), ...J(1262, 294)], [m("pausar"), ...J(1342, 294)], [m("editar"), ...J(1398, 294)], [m("excluir"), ...J(1444, 294)], [pausa, ...J(1342, 294)]])} cliques={[pausa]} />}
    >
      <TelaSites sites={sites} realce={r} />
      <Tarja de={pausa + 6} x={960} y={880}>SITE PAUSADO: NENHUM POPUP APARECE</Tarja>
    </CenaCrm>
  );
};

// ---------- capítulo 2: criar o popup
const VAZIO: Editor = { tpl: 0, titulo: "", texto: "", botao: "", foto: false, acao: 0, gatilho: 0, paginasModo: 0, freq: 0, campos: 3, obrig: [true, false, true] };
const PRONTO: Editor = {
  ...VAZIO,
  nomeInterno: "Orçamento banheiro",
  titulo: POPUP.titulo,
  texto: POPUP.texto,
  botao: POPUP.botao,
  sucesso: "Recebemos! Já vamos falar com você.",
  foto: true,
};
const MSG = "Olá! Sou {nome} e quero um orçamento para o meu banheiro.";
const COM_ACAO: Editor = { ...PRONTO, acao: 1, msg: MSG };
const COM_CAMPOS: Editor = { ...COM_ACAO, obrig: [true, true, false] };
const COM_REGRAS: Editor = { ...COM_CAMPOS, gatilho: 1, paginasModo: 2, paginas: "/banheiro/*", excluir: "/obrigado, /checkout/*", freq: 0 };

export const Cap21: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const abre = m("Novo") + 6;
  const r = ultimo<string | undefined>(frame, [[m("site") - 4, "site"], [m("Novo") - 4, "novo"], [abre, undefined], [m("esquerda") - 4, "conteudo"], [m("direita") - 4, "previa"], [m("celular") - 4, "mobile"], [m("resultado"), undefined]], undefined);
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("Popups"), 1.35, 1000, 200), Foco(abre + 4, 1, 800, 450), Foco(m("esquerda"), 1.35, 560, 450), Foco(m("direita"), 1.5, 1118, 330), Foco(m("celular"), 1.6, 1118, 640), Foco(m("resultado"), 1, 800, 450)], c.dur)}
      fora={<Cursor pontos={caminho([900, 600], [[m("Popups"), ...J(902, 151)], [m("site"), ...J(355, 215)], [m("Novo"), ...J(1470, 215)]])} cliques={[m("Popups"), m("Novo")]} />}
    >
      <TelaPopups realce={r} realceAba={frame < m("site") - 4 ? "Popups" : undefined} sobre={frame >= abre ? <EditorPopup e={{ ...VAZIO, realce: r }} novo /> : null} />
    </CenaCrm>
  );
};

export const Cap22: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const nome = digita("Orçamento banheiro", frame, m("nome") + 2, 0.8);
  const marcada = ultimo(frame, [[m("imagem") - 3, 0], [m("texto") - 3, 1], [m("barra") - 3, 2]], 0);
  const aberta = frame >= m("modelo") - 2 && frame < c.dur - 22;
  const tpl = frame < m("imagem") - 3 ? 0 : frame >= c.dur - 22 ? 0 : marcada;
  return (
    <CenaCrm quadros={rota(CENTRO, [Foco(m("nome"), 1.6, 560, 170), Foco(m("modelo"), 1.25, 800, 330)], c.dur)}>
      <TelaPopups sobre={<EditorPopup novo e={{ ...VAZIO, nomeInterno: nome, tpl, titulo: POPUP.titulo, botao: POPUP.botao, foto: true, texto: POPUP.texto, realce: frame < m("modelo") - 2 ? "nome" : "tpl", lista: aberta ? "tpl" : undefined, marcada }} />} />
    </CenaCrm>
  );
};

export const Cap23: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const rol = 150;
  const titulo = digita(POPUP.titulo, frame, m("Vai") - 2, 1.5);
  const realce = ultimo<string | undefined>(frame, [[m("titulo") - 3, "titulo"], [m("texto") - 3, "texto"], [m("imagem") - 3, "imagem"], [m("botao") - 3, "botao"], [m("sucesso") - 3, "sucesso"], [m("cores") - 3, "cores"], [m("Vai") - 4, "titulo"], [m("imagem", 1) - 3, "previa"]], undefined);
  const e: Editor = {
    ...VAZIO,
    nomeInterno: "Orçamento banheiro",
    titulo: frame >= m("Vai") - 4 ? titulo : "",
    texto: frame >= m("texto") ? POPUP.texto : "",
    foto: frame >= m("imagem") + 4,
    botao: frame >= m("botao") ? POPUP.botao : "",
    sucesso: frame >= m("sucesso") ? "Recebemos! Já vamos falar com você." : "",
    focal: k01(frame, m("ponto") - 6, m("ponto") + 6),
    realce,
  };
  return (
    <CenaCrm quadros={rota(CENTRO, [Foco(m("titulo"), 1.4, ED_X, edY("conteudo", rol, 200)), Foco(m("Vai"), 1.15, 800, 400), Foco(m("ponto") - 4, 1.3, 980, 300)], c.dur)}>
      <TelaPopups sobre={<EditorPopup novo e={e} rolagem={etapas(frame, [[0, 0], [m("titulo") - 14, rol]])} />} />
    </CenaCrm>
  );
};

export const Cap24: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const rol = posicaoBloco("acao") - 40;
  const marcada = ultimo(frame, [[m("capturar") - 3, 0], [m("abrir") - 3, 1], [m("grupo") - 3, 2], [m("Aqui"), 1]], 0);
  const aberta = frame >= m("capturar") - 6 && frame < m("Aqui") + 18;
  const escolheu = frame >= m("Aqui") + 18;
  const e: Editor = { ...PRONTO, acao: escolheu ? 1 : 0, msg: escolheu ? digita(MSG, frame, m("Aqui") + 24, 2) : "", lista: aberta ? "acao" : undefined, marcada, realce: escolheu ? "msg" : "acaoSel" };
  return (
    <CenaCrm quadros={rota(CENTRO, [Foco(m("botao"), 1.45, ED_X, edY("acao", rol, 60)), Foco(m("Aqui") + 18, 1.45, ED_X, edY("acao", rol, 200))], c.dur)}>
      <TelaPopups sobre={<EditorPopup novo e={e} rolagem={etapas(frame, [[0, 150], [4, rol]])} />} />
      <Tarja de={m("nome") - 4} ate={m("grupo") - 6} x={960} y={880}>{"OLÁ! SOU {NOME}..."}</Tarja>
    </CenaCrm>
  );
};

export const Cap25: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const rol = posicaoBloco("campos") - 60;
  const dica = m("dica") - 4;
  const obrig: readonly [boolean, boolean, boolean] = frame >= m("WhatsApp", 1) ? [true, true, false] : [true, false, true];
  const r = ultimo<string | undefined>(frame, [[m("campos") - 4, "campos"], [dica, "campo1"]], undefined);
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("campos"), 1.5, ED_X, edY("campos", rol, 110)), Foco(dica, 1.9, ED_X, edY("campos", rol, 90))], c.dur)}
      fora={<Cursor pontos={caminho([900, 700], [[m("WhatsApp", 1), ...J(714, edY("campos", rol, 85))], [m("email", 1), ...J(714, edY("campos", rol, 134))]])} cliques={[m("WhatsApp", 1), m("email", 1)]} />}
    >
      <TelaPopups sobre={<EditorPopup novo e={{ ...COM_ACAO, obrig: frame >= m("email", 1) ? [true, true, false] : obrig, realce: r }} rolagem={etapas(frame, [[0, posicaoBloco("acao") - 40], [4, rol]])} />} />
      <Tarja de={dica + 6} x={960} y={880}>DEIXE O WHATSAPP OBRIGATÓRIO</Tarja>
    </CenaCrm>
  );
};

export const Cap26: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const rol = posicaoBloco("regras") - 40;
  const marcada = ultimo(frame, [[m("segundos") - 3, 0], [m("rola") - 3, 1], [m("saindo") - 3, 2]], 0);
  const fecha = c.dur - 26;
  return (
    <CenaCrm quadros={rota(CENTRO, [Foco(m("regras"), 1.45, ED_X, edY("regras", rol, 120))], c.dur)}>
      <TelaPopups sobre={<EditorPopup novo e={{ ...COM_CAMPOS, gatilho: frame >= fecha ? 1 : 0, lista: frame >= m("segundos") - 8 && frame < fecha ? "gatilho" : undefined, marcada, realce: "gatilho" }} rolagem={etapas(frame, [[0, posicaoBloco("campos") - 60], [4, rol]])} />} />
    </CenaCrm>
  );
};

export const Cap27: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const rol = posicaoBloco("regras") - 40;
  const modo = frame >= m("paginas") + 10 ? 2 : 0;
  const r = ultimo<string | undefined>(frame, [[m("paginas") - 4, "paginasModo"], [m("banheiro") - 6, "paginas"], [m("obrigado") - 6, "excluir"], [m("frequencia") - 4, "freq"]], undefined);
  const e: Editor = {
    ...COM_CAMPOS,
    gatilho: 1,
    paginasModo: modo,
    paginas: digita("/banheiro/*", frame, m("banheiro") - 4, 0.6),
    excluir: digita("/obrigado, /checkout/*", frame, m("obrigado") - 4, 0.9),
    freq: 0,
    realce: r,
    lista: frame >= m("paginas") - 2 && frame < m("paginas") + 10 ? "paginas" : undefined,
    marcada: 2,
  };
  return (
    <CenaCrm quadros={rota(CENTRO, [Foco(m("paginas"), 1.5, ED_X, edY("regras", rol, 160)), Foco(m("obrigado"), 1.5, ED_X, edY("regras", rol, 300)), Foco(m("frequencia"), 1.6, ED_X, edY("regras", rol, 390))], c.dur)}>
      <TelaPopups sobre={<EditorPopup novo e={e} rolagem={rol} />} />
    </CenaCrm>
  );
};

export const Cap28: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const rol = posicaoBloco("destino") - 60;
  const fecha = m("salva") + 6;
  const r = ultimo<string | undefined>(frame, [[m("funil") - 4, "funil"], [m("etapa") - 4, "etapa"], [m("tag") - 4, "tag"], [m("Vendas") - 4, "funil"], [m("Novo") - 4, "etapa"], [m("Popup") - 4, "tag"], [m("ativo") - 6, "salvar"]], undefined);
  const e: Editor = {
    ...COM_REGRAS,
    funil: frame >= m("Vendas") - 2 ? "Vendas" : "",
    etapa: frame >= m("Novo") - 2 ? "Novo Lead" : "",
    tag: frame >= m("Popup") - 2 ? "Popup banheiro" : "",
    realce: r,
  };
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("destino"), 1.45, ED_X, edY("destino", rol, 120)), Foco(m("ativo") - 4, 1.4, 700, 780), Foco(fecha + 6, 1.3, 900, 280)], c.dur)}
      fora={<Cursor pontos={caminho([900, 700], [[m("salva"), ...J(830, edY("destino", rol, 340))]])} cliques={[m("salva")]} />}
    >
      <TelaPopups itens={frame >= fecha ? [POPUP_BANHEIRO, ...POPUPS_LOJA] : POPUPS_LOJA} sobre={frame < fecha ? <EditorPopup novo e={e} rolagem={etapas(frame, [[0, posicaoBloco("regras") - 40], [4, rol]])} /> : null} />
      <Tarja de={m("pronto") - 2} x={960} y={880}>POPUP ATIVO</Tarja>
    </CenaCrm>
  );
};

// ---------- capítulo 3: testar
export const Cap31: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const url = frame < m("codigo") - 4 ? `${SITE}/banheiro` : `${SITE}/banheiro${digita("?prosp_test=1", frame, m("codigo") - 4, 0.6)}`;
  const aparece = k01(frame, m("aparecem") - 4, m("aparecem") + 8);
  return (
    <CenaCrm quadros={rota(CENTRO, [Foco(m("codigo") - 6, 1.9, 420, 40), Foco(m("aparecem"), 1, 800, 450)], c.dur)}>
      <TelaSiteLoja url={url} popup={aparece} teste={frame >= m("aparecem") - 4} />
      <Tarja de={m("codigo") + 4} ate={m("aparecem") - 6} x={960} y={880}>?prosp_test=1 NO FIM DO ENDEREÇO</Tarja>
    </CenaCrm>
  );
};

export const Cap32: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const cel = m("celular") - 4;
  const zap = m("conversa") - 4;
  const p = { ...POPUP, nome: digita("Marcos Oliveira", frame, m("preenche"), 0.7), whats: digita("(81) 90000-1234", frame, m("preenche") + 14, 0.7), aperta: k01(frame, m("botao") - 2, m("botao") + 2) - k01(frame, m("botao") + 4, m("botao") + 8) };
  return (
    <Troca cortes={[cel]}>
      {[
        <CenaCrm key="a" quadros={fixo(Foco(0, 1, 800, 450)) as never}>
          <TelaSiteLoja popup={1} teste />
        </CenaCrm>,
        <AbsoluteFill key="b">
          <Moldura escala={0.9} estilo={{ left: 330, top: 94 }}>
            {frame < zap ? <SiteCelular p={p} /> : <WhatsCelular texto={digita("Olá! Sou Marcos e quero um orçamento para o meu banheiro.", frame, zap + 4, 3)} />}
          </Moldura>
          <Surge de={cel + 6} style={{ left: 880, top: 300 }}>
            <Etiqueta>NO CELULAR</Etiqueta>
            <Grande t="O MARCOS PREENCHE" tam={72} />
          </Surge>
          <Surge de={zap + 2} style={{ left: 880, top: 520 }}>
            <Sub t="e a conversa abre no WhatsApp" tam={40} />
            <div style={{ ...TITULO, fontSize: 60, marginTop: 6, ...textoDegrade }}>com a mensagem pronta</div>
          </Surge>
        </AbsoluteFill>,
      ]}
    </Troca>
  );
};

// ---------- capítulo 4: formulários
export const Cap41: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const abre = m("editor") - 4;
  const salvo = m("salvar") + 6;
  const e: Editor = { ...PRONTO, nomeInterno: "Orçamento de reforma", titulo: "Peça o orçamento da sua reforma", tpl: 1, foto: false, codigo: frame >= salvo, realce: frame >= salvo ? "codigo" : undefined };
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("Formularios"), 1.4, 800, 230), Foco(abre + 4, 1, 800, 450), Foco(salvo + 4, 1.7, ED_X, 300)], c.dur)}
      fora={<Cursor pontos={caminho([900, 600], [[m("Formularios"), ...J(1157, 151)], [m("Criados"), ...J(370, 215)], [m("editor") - 10, ...J(1460, 300)], [m("cola"), ...J(830, 300)]])} cliques={[m("Formularios"), m("Criados"), m("editor") - 10, m("cola")]} />}
    >
      <TelaFormCriados realce={frame < abre ? (frame >= m("Criados") - 4 ? "sub" : undefined) : undefined} sobre={frame >= abre ? <EditorPopup form e={e} novo={frame < salvo} /> : null} />
      <Tarja de={m("regras") - 4} ate={salvo - 4} x={960} y={880}>MESMO EDITOR, SEM REGRAS DE EXIBIÇÃO</Tarja>
      <Tarja de={m("cola") - 2} x={960} y={880}>COLE NO PONTO DA PÁGINA</Tarja>
    </CenaCrm>
  );
};

export const Cap42: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const liga = m("liga");
  const itens: Detectado[] = DETECTADOS.map((d, i) => ({ ...d, surge: k01(frame, m("aparece") - 4 + i * 6, m("aparece") + 4 + i * 6) }));
  const r = ultimo<string | undefined>(frame, [[m("Detectados") - 4, "sub"], [liga - 4, "detectar"], [m("campos") - 4, "campos0"]], undefined);
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("Detectados"), 1.6, 500, 210), Foco(liga, 1.6, 1300, 290), Foco(m("aparece"), 1.1, 850, 520)], c.dur)}
      fora={<Cursor pontos={caminho([900, 600], [[m("Detectados"), ...J(520, 215)], [liga, ...J(1290, 290)]])} cliques={[m("Detectados"), liga]} />}
    >
      <TelaDetectados ligado={frame >= liga + 2} itens={itens} realce={r} mostra={k01(frame, m("aparece") - 8, m("aparece"))} />
    </CenaCrm>
  );
};

export const Cap43: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const itens: Detectado[] = DETECTADOS.map((d, i) =>
    i === 0
      ? { ...d, funil: frame >= m("funil") ? "Vendas" : undefined, etapa: frame >= m("etapa") ? "Novo Lead" : undefined, tag: frame >= m("tag") ? "Site: Fale conosco" : undefined, capturar: frame >= m("capturar") }
      : i === 1
        ? { ...d, funil: "Vendas", etapa: "Novo Lead", tag: "Site: Orçamento", capturar: true }
        : d,
  );
  const r = ultimo<string | undefined>(frame, [[m("funil") - 4, "funil0"], [m("etapa") - 4, "etapa0"], [m("tag") - 4, "tag0"], [m("capturar") - 4, "capturar0"], [m("continua") - 4, undefined]], undefined);
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("funil"), 1.55, 850, 470), Foco(m("capturar") - 2, 1.8, 560, 400), Foco(m("continua"), 1, 800, 450)], c.dur)}
      fora={<Cursor pontos={caminho([900, 600], [[m("funil"), ...J(500, 485)], [m("etapa"), ...J(900, 485)], [m("tag"), ...J(1300, 485)], [m("capturar"), ...J(480, 400)]])} cliques={[m("funil"), m("etapa"), m("tag"), m("capturar")]} />}
    >
      <TelaDetectados itens={itens} realce={r} />
      <Tarja de={m("continua") - 2} x={960} y={880}>O FORMULÁRIO DO SITE CONTINUA FUNCIONANDO</Tarja>
    </CenaCrm>
  );
};

// ---------- capítulo 5: para onde vai o lead
export const Cap51: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const card = m("card") - 4;
  const hist = m("historico") - 4;
  return (
    <Troca cortes={[card, hist]}>
      {[
        <AbsoluteFill key="a">
          <Cartao x={360} y={270} w={1200} h={480} de={m("contato") - 4} borda={VERDE}>
            <Etiqueta>TODO ENVIO VÁLIDO</Etiqueta>
            <Grande t="VIRA CONTATO" tam={96} />
            <Surge de={m("Lead") - 4} style={{ left: 50, top: 260 }}><Sub t="tipo: Lead" tam={40} /></Surge>
            <Surge de={m("tag") - 4} style={{ left: 50, top: 330 }}><div style={{ ...TITULO, fontSize: 52, ...textoDegrade }}>tag: Popup banheiro</div></Surge>
          </Cartao>
        </AbsoluteFill>,
        <CenaCrm key="b" quadros={rota(CENTRO, [Foco(card + 8, 1.5, 500, 420)], 1e4)}>
          <TelaKanban marcos={{ ...MARCOS, dono: undefined, nota: undefined, canal: "Site: Popup banheiro", aceso: true }} entra={card + 10} />
        </CenaCrm>,
        <CenaCrm key="c" quadros={rota(CENTRO, [Foco(hist + 8, 1.55, 760, 600)], 1e4)}>
          <TelaCardProsp realce={frame >= m("popup") - 4 ? "historico" : undefined} />
        </CenaCrm>,
      ]}
    </Troca>
  );
};

export const Cap52: React.FC<P> = ({ c }) => {
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  return (
    <>
      <Cartao x={170} y={250} w={760} h={480} de={m("Chat") - 6}>
        <Etiqueta>SIMPLÍ CHAT</Etiqueta>
        <Grande t="CONTATO CRIADO" tam={68} />
        <Sub t="telefone no formato internacional, pronto para a equipe chamar" />
      </Cartao>
      <Cartao x={990} y={250} w={760} h={480} de={m("duas") - 4} borda={VERDE}>
        <Etiqueta>PREENCHEU DUAS VEZES?</Etiqueta>
        <Grande t="NÃO DUPLICA" tam={68} degrade />
        <Surge de={m("telefone") - 4} style={{ left: 50, top: 250 }}><Sub t="encontrado pelo telefone" /></Surge>
        <Surge de={m("vazios") - 8} style={{ left: 50, top: 310 }}><Sub t="só completa o que estava vazio" /></Surge>
      </Cartao>
    </>
  );
};

// ---------- capítulo 6: métricas
const MET_Y = { cartoes: 380, grafico: 620, desempenho: 900 };
export const Cap61: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const lista = frame >= m("site") - 6 && frame < m("site") + 14 ? 1 : undefined;
  const r = ultimo<string | undefined>(frame, [[m("site") - 6, "site"], [m("visitantes") - 4, "visitantes"], [m("leads") - 4, "leads"], [m("curva") - 8, "grafico"]], undefined);
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("Metricas"), 1.4, 700, 220), Foco(m("visitantes"), 1.45, 900, MET_Y.cartoes), Foco(m("curva") - 6, 1.1, 900, MET_Y.grafico)], c.dur)}
      fora={<Cursor pontos={caminho([900, 600], [[m("Metricas"), ...J(392, 151)], [m("site"), ...J(360, 215)], [m("site") + 10, ...J(360, 290)]])} cliques={[m("Metricas"), m("site"), m("site") + 10]} />}
    >
      <TelaMetricas todos={frame < m("site") + 12} lista={lista} realce={r} grafico={k01(frame, m("curva") - 10, m("curva") + 30)} />
    </CenaCrm>
  );
};

export const Cap62: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const edita = m("meta") - 4;
  const ok = m("cartao") - 2;
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(edita, 1.8, 700, MET_Y.cartoes + 30), Foco(m("projecao") - 4, 1.4, 900, 520)], c.dur)}
      fora={<Cursor pontos={caminho([900, 600], [[edita, ...J(1050, 344)], [ok - 4, ...J(535, 432)]])} cliques={[edita, ok - 4]} />}
    >
      <TelaMetricas meta={frame >= ok} editando={frame >= edita && frame < ok ? digita("5000", frame, edita + 6, 0.4) : undefined} realce={frame >= m("atingido") - 4 ? "visitantes" : undefined} />
    </CenaCrm>
  );
};

export const Cap63: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const rol = etapas(frame, [[0, 0], [m("desempenho") - 10, 560], [m("grafico") - 8, 760], [m("tabela") - 8, 1060]], 16);
  const r = ultimo<string | undefined>(frame, [[m("impressoes") - 3, "impressoes"], [m("envios") - 3, "envios"], [m("capturados") - 6, "capturados"], [m("conversao") - 3, "conv"], [m("grafico") - 3, "porDia"], [m("origem") - 3, "origem"], [m("tabela") - 3, "tabelaPopups"], [m("detectado") - 6, "tabelaDetectados"]], undefined);
  return (
    <CenaCrm quadros={rota(CENTRO, [Foco(m("impressoes"), 1.3, 900, 480), Foco(m("tabela"), 1.25, 900, 500)], c.dur)}>
      <TelaMetricas meta rolagem={rol} realce={r} />
    </CenaCrm>
  );
};

export const Cap64: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  return (
    <CenaCrm quadros={rota(CENTRO, [Foco(m("aviso"), 1.6, 900, 380)], c.dur)}>
      <TelaMetricas meta rolagem={560} aviso={k01(frame, m("aviso") - 6, m("aviso") + 4)} realce="aviso" />
      <Tarja de={m("obrigatorio") - 10} x={960} y={880}>PEÇA O WHATSAPP COMO OBRIGATÓRIO</Tarja>
    </CenaCrm>
  );
};

// ---------- capítulo 7: SDR
export const Cap71: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const r = ultimo<string | undefined>(frame, [[m("conversas") - 3, "conversas"], [m("links") - 3, "links"], [m("reunioes") - 3, "reunioes"], [m("taxa") - 3, "taxa"]], undefined);
  return (
    <CenaCrm
      quadros={rota(CENTRO, [Foco(m("SDR"), 1.4, 650, 200), Foco(m("conversas"), 1.5, 900, 290)], c.dur)}
      fora={<Cursor pontos={caminho([900, 600], [[m("SDR"), ...J(647, 151)]])} cliques={[m("SDR")]} />}
    >
      <TelaSdr realce={r} linhas={0} numeros={k01(frame, m("conversas") - 10, m("taxa") + 10)} />
      <Tarja de={m("Agente") - 4} ate={m("conversas") - 6} x={960} y={880}>COM O MÓDULO AGENTE DE IA</Tarja>
    </CenaCrm>
  );
};

export const Cap72: React.FC<P> = ({ c }) => {
  const frame = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const linhas = Math.min(4, Math.max(0, Math.floor((frame - m("tabela") + 4) / 5)));
  return (
    <CenaCrm quadros={rota(CENTRO, [Foco(m("tabela"), 1.35, 900, 500)], c.dur)}>
      <TelaSdr realce="tabela" linhas={linhas} />
    </CenaCrm>
  );
};

// ---------- fechamento
const JORNADA = [
  ["entrou", "ENTROU NO SITE"],
  ["viu", "VIU O POPUP CERTO"],
  ["deixou", "DEIXOU O WHATSAPP"],
  ["card", "VIROU CARD NO FUNIL"],
  ["metricas", "NAS MÉTRICAS"],
] as const;
export const Fim1: React.FC<P> = ({ c }) => {
  const m = (p: string) => marca(c.fala, p);
  return (
    <>
      <Surge de={4} style={{ left: 0, right: 0, top: 150, textAlign: "center" }}>
        <Etiqueta>A JORNADA DO MARCOS</Etiqueta>
      </Surge>
      {JORNADA.map(([p, t], i) => (
        <Surge key={p} de={m(p) - 4} style={{ left: 120 + i * 345, top: 380 }}>
          <div style={{ width: 300, height: 300, boxSizing: "border-box", padding: "34px 28px", borderRadius: 22, background: "#141815", border: `1px solid ${i === 3 ? VERDE : "#2A2F2B"}` }}>
            <div style={{ width: 60, height: 60, borderRadius: 30, background: VERDE, color: "#0B0B0C", ...TITULO, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
            <div style={{ ...TITULO, fontSize: 36, lineHeight: 1.12, color: "white", marginTop: 26 }}>{t}</div>
          </div>
        </Surge>
      ))}
    </>
  );
};

export const Fim2: React.FC<P> = ({ c }) => {
  const m = (p: string) => marca(c.fala, p);
  return (
    <>
      <FotoAna arquivo="ana-verde.jpg" x={120} dur={c.dur} />
      <Surge de={m("Prospeccao") - 6} style={{ left: 940, top: 200 }}>
        <Img src={staticFile("midia/logo-simpli-crm-escuro.png")} style={{ width: 560 }} />
        <div style={{ ...TITULO, fontSize: 64, color: "white", marginTop: 20 }}>PROSPECÇÃO</div>
        <Sub t="cada visita com chance de virar conversa" />
      </Surge>
      <Surge de={m("link") - 6} style={{ left: 940, top: 560 }}>
        <div style={{ fontFamily, fontWeight: 600, fontSize: 36, color: CINZA, marginBottom: 10 }}>Fale com o nosso time</div>
        <div style={{ ...TITULO, fontSize: 58, color: "white" }}>LINK NA DESCRIÇÃO</div>
      </Surge>
      <Surge de={m("bora") - 4} style={{ left: 940, top: 760 }}>
        <div style={{ ...TITULO, fontSize: 60, ...textoDegrade }}>Bora simplificar juntos!</div>
      </Surge>
    </>
  );
};
