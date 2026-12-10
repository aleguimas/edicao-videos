import type React from "react";
import { AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { caminho, Cursor, rota } from "../../manuais simplí/agentic-office/edicao/src/agentic/App";
import { TarjaAna } from "../../manuais simplí/agentic-office/edicao/src/ana/Ana";
import { ANTES, type Cena, FPS, marca, type Vozes } from "../../manuais simplí/agentic-office/edicao/src/ana/voz";
import { Selo } from "../../manuais simplí/agentic-office/edicao/src/apresentacao/comum";
import { CENTRO } from "../../manuais simplí/agentic-office/edicao/src/crm/Cenas";
import { Foco, Tarja, Troca } from "../../manuais simplí/agentic-office/edicao/src/crm/Cenas2";
import { CINZA, fontFamily, fonteMono, textoDegrade, TITULO, VERDE } from "../../manuais simplí/agentic-office/edicao/src/fonte";
import { type Capitulo, type Entrada, Etiqueta, FotoAna, type Item, Montagem, Surge } from "../../manuais simplí/agentic-office/edicao/src/verbas/Montagem";
import { AndroidChrome, COMPARTILHAR, IphoneSafari, ITEM_ADICIONAR, ITEM_INSTALAR, ITEM_TELA_INICIO, Moldura, PONTOS, TelaInicio, Toque } from "./Celular";
import {
  BOTAO_ENTRAR,
  EDITAR,
  ORIGEM,
  TelaDashboard,
  CenaNava,
  ITEM,
  ITEM_FAQ,
  J,
  LIXEIRA,
  type MsgBot,
  TelaBotPiloto,
  TelaContatos,
  TelaCrmNava,
  TelaFaqNava,
  TelaLogin,
  INFO_CARTAO,
  FichaCliente,
  LINHA_ANDRE,
  type SecaoFicha,
  LINHA_FAQ,
  TOPO_FAQ,
} from "./Telas";
import vozes from "./voz.json";

// Boas-vindas da Ana à Nava Barbearia (16:9): acesso, FAQ, Bot Piloto, Contatos e CRM.
// Falas em scripts/falas.json; base: guia de testes do Bot Piloto e da FAQ.

type P = { readonly c: Cena };
const k01 = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const URL = "crm.simpli.ia.br";

const Logos: React.FC<{ readonly tam?: number }> = ({ tam = 1 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 46 * tam }}>
    <Img src={staticFile("midia/logo-nava-barbearia.jpeg")} style={{ width: 300 * tam, height: 300 * tam, borderRadius: 24 * tam, border: "1px solid #2A2F2B" }} />
    <div style={{ ...TITULO, fontSize: 70 * tam, color: VERDE }}>+</div>
    <Img src={staticFile("midia/logo-simpli-crm-escuro.png")} style={{ width: 520 * tam }} />
  </div>
);

// ---------- abertura: a Ana dá as boas-vindas
const PASSOS = ["ACESSO", "NO CELULAR", "FAQ", "BOT PILOTO", "CONTATOS E CRM"];
const Abertura: React.FC<P> = ({ c }) => {
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  return (
    <>
      <FotoAna arquivo="ana-verde-2.0.jpg" x={120} dur={c.dur} />
      <Surge de={0} style={{ left: 940, top: 120 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <Img src={staticFile("midia/logo-nava-barbearia.jpeg")} style={{ width: 170, height: 170, borderRadius: 18, border: "1px solid #2A2F2B" }} />
          <div>
            <Etiqueta>BOAS-VINDAS</Etiqueta>
            <div style={{ ...TITULO, fontSize: 64, lineHeight: 1.05, color: "white", marginTop: 6 }}>NAVA</div>
            <div style={{ ...TITULO, fontSize: 64, lineHeight: 1.05, ...textoDegrade }}>BARBEARIA</div>
          </div>
        </div>
      </Surge>
      <Sequence from={m("Ana") - 4} layout="none">
        <TarjaAna x={940} y={380} />
      </Sequence>
      <Surge de={m("Simplí", 1) - 6} style={{ left: 940, top: 590 }}>
        <div style={{ fontFamily, fontWeight: 600, fontSize: 32, color: CINZA, marginBottom: 16 }}>Neste vídeo</div>
      </Surge>
      {PASSOS.map((p, i) => (
        <Surge key={p} de={m("Simplí", 1) + i * 5} style={{ left: 940 + (i % 2) * 400, top: 650 + Math.floor(i / 2) * 84 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(11,11,12,0.92)", border: "1px solid rgba(60,224,30,0.5)", borderRadius: 12, padding: "11px 20px", width: 330, boxSizing: "border-box" }}>
            <span style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 24, color: VERDE }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ ...TITULO, fontSize: 28, color: "white" }}>{p}</span>
          </div>
        </Surge>
      ))}
    </>
  );
};

// ---------- 1. acesso
const Acesso: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const entrar = m("gestor") + 4;
  const quadros = rota(CENTRO, [Foco(m("endereço"), 1.35, 798, 440), Foco(m("testes"), 1.6, 798, 520)], c.dur);
  const pts = caminho(J(1180, 700), [[entrar, ...J(...BOTAO_ENTRAR)]]);
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/login`} fora={<Cursor pontos={pts} cliques={[entrar]} />}>
        <TelaLogin email={f >= m("e-mail") ? "seu-email@exemplo.com" : ""} senha={f >= m("senha") ? 8 : 0} botao={f >= m("gestor")} />
      </CenaNava>
      <Surge de={m("endereço") - 6} ate={m("testes") - 10} style={{ left: 0, right: 0, top: 130, display: "flex", justifyContent: "center", zIndex: 40 }}>
        <div style={{ background: "rgba(11,11,12,0.95)", border: `2px solid ${VERDE}`, borderRadius: 16, padding: "16px 40px", ...TITULO, fontSize: 64, color: "white" }}>
          {URL.split(".")[0]}.<span style={textoDegrade}>simpli</span>.ia.br
        </div>
      </Surge>
      <Surge de={m("computador") - 4} ate={m("testes") - 10} style={{ left: 0, right: 0, top: 270, display: "flex", justifyContent: "center", gap: 20, zIndex: 40 }}>
        {["COMPUTADOR", "CELULAR"].map((t, i) => (
          <div key={t} style={{ opacity: f >= m(i ? "celular" : "computador") - 4 ? 1 : 0, background: VERDE, color: "#0B0B0C", borderRadius: 10, padding: "8px 20px", ...TITULO, fontSize: 26 }}>{t}</div>
        ))}
      </Surge>
      <Tarja de={m("gestor") - 4} y={120}>TESTES COMPLETOS: LOGIN DE GESTOR</Tarja>
    </>
  );
};

// ---------- 1b. onde fica cada coisa no menu
const ItensMenu: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const marcas: readonly (readonly [string, string])[] = [["Contatos", "contatos"], ["Bot", "bot"], ["CRM", "crm"], ["FAQ", "faq"]];
  const acesos = marcas.filter(([p]) => f >= m(p) - 3).map(([, id]) => id);
  const quadros = rota(CENTRO, [Foco(m("menu"), 1.35, 420, 420), Foco(m("FAQ"), 1.35, 420, 560)], c.dur);
  const pts = caminho(J(700, 400), marcas.map(([p, id]) => [m(p), ...J(...(id === "faq" ? ITEM_FAQ : ITEM(id)))] as const));
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/app/dashboard`} fora={<Cursor pontos={pts} />}>
        <TelaDashboard acesos={acesos} />
      </CenaNava>
      <Selo de={m("menu") - 4} texto="TUDO NO MENU À ESQUERDA" x={1100} y={110} />
    </>
  );
};

// ---------- 2. no celular (passo a passo do anexo "Simplí CRM na tela inicial")
const CX = 300;
const CY = 90;
const Passos: React.FC<{ readonly titulo: string; readonly sub: string; readonly de: number; readonly itens: readonly (readonly [number, string])[] }> = ({ titulo, sub, de, itens }) => (
  <>
    <Surge de={de} style={{ left: 860, top: 150 }}>
      <Etiqueta>{sub}</Etiqueta>
      <div style={{ ...TITULO, fontSize: 64, color: "white", marginTop: 6 }}>{titulo}</div>
    </Surge>
    {itens.map(([d, t], i) => (
      <Surge key={t} de={d} style={{ left: 860, top: 320 + i * 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 54, height: 54, borderRadius: 27, background: VERDE, color: "#0B0B0C", display: "flex", alignItems: "center", justifyContent: "center", ...TITULO, fontSize: 30 }}>{i + 1}</div>
          <div style={{ ...TITULO, fontSize: 36, color: "white", maxWidth: 760 }}>{t}</div>
        </div>
      </Surge>
    ))}
  </>
);

const Cel1: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const android = m("Android") - 4;
  const toquePontos = m("pontinhos");
  const menu = f >= toquePontos + 4;
  const acesa = f >= m("Instalar") - 3 ? "Instalar app" : f >= m("Adicionar") - 3 ? "Adicionar à tela inicial" : undefined;
  return (
    <>
      <Moldura x={CX} y={CY}>
        {f < android ? <TelaInicio entra={m("tela") - 4} /> : <AndroidChrome menu={menu} acesa={acesa} />}
        <Toque x={PONTOS[0]} y={PONTOS[1]} de={toquePontos} />
        <Toque x={ITEM_ADICIONAR[0]} y={ITEM_ADICIONAR[1]} de={m("Adicionar")} />
        <Toque x={ITEM_INSTALAR[0]} y={ITEM_INSTALAR[1]} de={m("Instalar")} />
      </Moldura>
      <Surge de={0} ate={android - 8} style={{ left: 860, top: 330 }}>
        <Etiqueta>NO CELULAR</Etiqueta>
        <div style={{ ...TITULO, fontSize: 70, lineHeight: 1.08, color: "white", marginTop: 8 }}>SIMPLÍ CRM NA</div>
        <div style={{ ...TITULO, fontSize: 70, lineHeight: 1.08, ...textoDegrade }}>TELA INICIAL</div>
        <div style={{ fontFamily, fontWeight: 700, fontSize: 34, color: CINZA, marginTop: 18 }}>Acesse seu CRM com apenas um toque.</div>
      </Surge>
      {f >= android ? (
        <Passos titulo="ANDROID" sub="GOOGLE CHROME" de={android} itens={[[m("Chrome") - 4, "Abra o site no Chrome"], [toquePontos - 4, "Toque nos três pontos ⋮"], [m("Adicionar") - 4, "“Adicionar à tela inicial” ou “Instalar aplicativo”"]]} />
      ) : null}
    </>
  );
};

const Cel2: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const toqueComp = m("Compartilhar");
  const abre = k01(f, toqueComp + 2, toqueComp + 14);
  const toqueAdd = m("Adicionar");
  const pronto = m("Pronto") - 4;
  return (
    <>
      <Moldura x={CX} y={CY}>
        {f < pronto ? <IphoneSafari folha={abre} acesa={f >= toqueAdd - 3} /> : <TelaInicio entra={pronto + 4} />}
        <Toque x={COMPARTILHAR[0]} y={COMPARTILHAR[1]} de={toqueComp} />
        <Toque x={ITEM_TELA_INICIO[0]} y={ITEM_TELA_INICIO[1]} de={toqueAdd} />
      </Moldura>
      <Passos titulo="IPHONE" sub="SAFARI" de={0} itens={[[m("Safari") - 4, "Abra o site no Safari"], [toqueComp - 4, "Toque em Compartilhar ⬆"], [toqueAdd - 4, "“Adicionar à Tela de Início”"]]} />
      <Surge de={pronto} style={{ left: 860, top: 640 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, background: "rgba(11,11,12,0.95)", border: `2px solid ${VERDE}`, borderRadius: 14, padding: "14px 26px" }}>
          <span style={{ ...TITULO, fontSize: 36, color: VERDE }}>✓ PRONTO!</span>
          <span style={{ fontFamily, fontWeight: 700, fontSize: 28, color: "white" }}>O ícone do CRM aparece na tela inicial.</span>
        </div>
      </Surge>
    </>
  );
};

// ---------- 2. FAQ
const TEMAS: readonly (readonly [string, readonly number[]])[] = [
  ["Serviços", [0, 1]],
  ["profissionais", [2, 3]],
  ["horários", [4]],
  ["endereços", [5, 6]],
  ["pagamento", [7]],
];
const yFaq = (i: number) => TOPO_FAQ + i * LINHA_FAQ;
const Faq1: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const clique = m("FAQ");
  let acesas: readonly number[] = [];
  TEMAS.forEach(([p, ls]) => {
    if (f >= m(p) - 3) acesas = ls;
  });
  const alvos = TEMAS.map(([p, ls]) => Foco(m(p), 1.45, 800, yFaq(ls[0]) + 40));
  const quadros = rota(CENTRO, [Foco(m("menu") - 6, 1.7, 160, 760), Foco(m("IA"), 1.15, 800, 460), ...alvos], c.dur);
  const pts = caminho(J(900, 500), [[clique, ...J(...ITEM_FAQ)], [m("Serviços"), ...J(1300, 640)]]);
  const noMenu = f >= clique - 3 && f < m("IA");
  return (
    <>
      <Troca cortes={[clique + 4]}>
        {[
          <CenaNava key="a" quadros={quadros} url={`${URL}/app/dashboard`} fora={<Cursor pontos={pts} cliques={[clique]} />}>
            <TelaDashboard acesos={noMenu ? ["faq"] : []} />
          </CenaNava>,
          <CenaNava key="b" quadros={quadros} url={`${URL}/app/faq`} fora={<Cursor pontos={pts} cliques={[clique]} />}>
            <TelaFaqNava acesas={acesas} acesos={noMenu ? ["faq"] : []} />
          </CenaNava>,
        ]}
      </Troca>
      <Selo de={m("IA") - 4} texto="14 PERGUNTAS · BASE DA IA" x={960} y={110} />
    </>
  );
};

// a origem no fim de cada resposta
const Faq2: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const troca = m("Simplí") - 4;
  const aberta = f >= troca ? 8 : 0;
  const quadros = rota(CENTRO, [Foco(m("final") - 4, 1.6, 600, ORIGEM(0)[1] - 30), Foco(troca + 6, 1.6, 600, ORIGEM(8)[1] - 30)], c.dur);
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/app/faq`}>
        <TelaFaqNava aberta={aberta} origemAcesa={f >= m("veio") - 3} />
      </CenaNava>
      <Tarja de={m("veio") - 4} y={110}>NO FINAL DE CADA RESPOSTA: A ORIGEM</Tarja>
    </>
  );
};

const Aviso: React.FC<{ readonly de: number; readonly ate?: number; readonly cor: string; readonly rotulo: string; readonly children: React.ReactNode; readonly linha2?: React.ReactNode; readonly de2?: number; readonly topo?: number }> = ({ de, ate, cor, rotulo, children, linha2, de2 = 1e9, topo = 470 }) => {
  const f = useCurrentFrame();
  return (
    <Surge de={de} ate={ate} style={{ left: 110, top: topo, zIndex: 40 }}>
      <div style={{ background: "rgba(11,11,12,0.96)", border: `3px solid ${cor}`, borderRadius: 18, padding: "20px 32px", width: 760, boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}>
        <div style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: cor }}>{rotulo}</div>
        <div style={{ ...TITULO, fontSize: 44, lineHeight: 1.15, color: "white", marginTop: 8 }}>{children}</div>
        {linha2 && f >= de2 ? <div style={{ fontFamily, fontWeight: 700, fontSize: 30, lineHeight: 1.3, color: CINZA, marginTop: 12 }}>{linha2}</div> : null}
      </div>
    </Surge>
  );
};

const Faq3: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string, n = 0) => marca(c.fala, p, n);
  const simpli = m("Simplí") - 6;
  const editar = m("editar");
  const aberta = f >= simpli ? 8 : 0;
  const quadros = rota(CENTRO, [Foco(4, 1.35, 1000, ORIGEM(0)[1] - 40), Foco(simpli + 4, 1.35, 1000, ORIGEM(8)[1] - 60)], c.dur);
  const pts = caminho(J(1200, 700), [[m("editem"), ...J(...EDITAR(0))], [editar, ...J(...EDITAR(8))]]);
  const proibido = f >= m("editem") - 3 && f < simpli;
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/app/faq`} fora={<Cursor pontos={pts} cliques={[editar]} />}>
        <TelaFaqNava aberta={aberta} origemAcesa lapis={proibido ? "proibido" : f >= editar - 3 ? "ok" : undefined} />
      </CenaNava>
      <Aviso topo={600} de={m("Trinks") - 4} ate={simpli - 8} cor="#EF4444" rotulo="ATENÇÃO · FONTE: TRINKS" de2={m("sobrescreve") - 4}
        linha2={<>A atualização semanal sobrescreve e <span style={{ color: "#FCA5A5" }}>a alteração se perde</span>.{f >= m("corrijam") - 4 ? <><br /><span style={{ color: "#93C5FD" }}>Corrijam direto na Trinks.</span></> : null}</>}>
        NÃO EDITEM AQUI
      </Aviso>
      <Aviso topo={150} de={simpli} cor={VERDE} rotulo="FONTE: SIMPLÍ">O GESTOR EDITA AQUI MESMO</Aviso>
    </>
  );
};

// ---------- 3. Bot Piloto
const PERGUNTA = "Quanto custa o corte?";
const RESPOSTA = "O corte sai por R$ 90, nas duas unidades. Quer que eu te ajude a agendar um horário?";
const Bot1: React.FC<P> = ({ c }) => {
  const m = (p: string) => marca(c.fala, p);
  const clique = m("Bot");
  const quadros = rota(CENTRO, [Foco(clique + 14, 1.9, 420, 60), Foco(m("Nada"), 1, 800, 450)], c.dur);
  const pts = caminho(J(800, 600), [[clique, ...J(...ITEM("bot"))]]);
  return (
    <>
      <Troca cortes={[clique + 2]}>
        {[
          <CenaNava key="a" quadros={quadros} url={`${URL}/app/faq`} fora={<Cursor pontos={pts} cliques={[clique]} />}>
            <TelaFaqNava />
          </CenaNava>,
          <CenaNava key="b" quadros={quadros} url={`${URL}/app/bot-piloto`} fora={<Cursor pontos={pts} cliques={[clique]} />}>
            <TelaBotPiloto />
          </CenaNava>,
        ]}
      </Troca>
      <Tarja de={m("Nada") - 4} y={120}>TESTE SEGURO: NADA CHEGA AOS CLIENTES</Tarja>
    </>
  );
};

const Bot2: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const de = m("quanto") - 4;
  const envia = de + Math.ceil(PERGUNTA.length / 1.4) + 4;
  const responde = envia + 26;
  const digitado = f < envia ? PERGUNTA.slice(0, Math.max(0, Math.floor((f - de) * 1.4))) : "";
  const msgs: MsgBot[] = [...(f >= envia ? [{ quem: "voce" as const, texto: PERGUNTA }] : []), ...(f >= responde ? [{ quem: "ia" as const, texto: RESPOSTA }] : [])];
  const midia = f >= m("áudio") - 3 ? "audio" : undefined;
  const quadros = rota(CENTRO, [Foco(de, 1.35, 800, 780), Foco(envia + 4, 1.15, 800, 420)], c.dur);
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/app/bot-piloto`}>
        <TelaBotPiloto msgs={msgs} digitando={digitado} pensando={f >= envia + 4 && f < responde} acesoMidia={midia} />
      </CenaNava>
      <Selo de={m("cliente") - 4} texto="ESCREVA COMO UM CLIENTE NO WHATSAPP" x={960} y={110} />
    </>
  );
};

const DIA_A_DIA = ["Quanto custa o corte?", "Vocês abrem domingo?", "Qual o endereço?", "Aceita PIX?", "Tem corte infantil?"];
const Bot3: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const clique = m("lixeira");
  const limpa = clique + 8;
  const sai = m("entre") - 6;
  const msgs: MsgBot[] = f < limpa ? [{ quem: "voce", texto: PERGUNTA }, { quem: "ia", texto: RESPOSTA }] : [];
  const quadros = rota(CENTRO, [Foco(sai + 10, 1, 800, 450), Foco(clique - 4, 1.7, 1500, 80), Foco(limpa + 12, 1, 800, 450)], c.dur);
  const pts = caminho(J(1100, 500), [[clique, ...J(...LIXEIRA)]]);
  const escurece = interpolate(f, [m("perguntas") - 8, m("perguntas"), sai, sai + 8], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/app/bot-piloto`} fora={<Cursor pontos={pts} cliques={[clique]} />}>
        <TelaBotPiloto msgs={msgs} acesoLixeira={f >= clique - 3 && f < limpa + 20} />
      </CenaNava>
      <AbsoluteFill style={{ background: "rgba(11,11,12,0.86)", opacity: escurece }} />
      <Surge de={m("Testem") - 4} ate={sai} style={{ left: 170, top: 150 }}>
        <Etiqueta>TESTEM À VONTADE</Etiqueta>
        <div style={{ ...TITULO, fontSize: 70, color: "white", marginTop: 6 }}>
          AS PERGUNTAS DO <span style={textoDegrade}>DIA A DIA</span>
        </div>
      </Surge>
      {DIA_A_DIA.map((t, i) => (
        <Surge key={t} de={m("perguntas") + i * 6} ate={sai} style={{ left: 170 + (i % 2) * 620, top: 330 + Math.floor(i / 2) * 110 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#D1FAE5", color: "#0B0B0C", borderRadius: 18, padding: "16px 28px", fontFamily, fontWeight: 700, fontSize: 34, boxShadow: "0 12px 30px rgba(0,0,0,0.4)" }}>{t}</div>
        </Surge>
      ))}
    </>
  );
};

// ---------- 4. Contatos e CRM
const Contatos: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const clique = m("Contatos");
  const unidade = f >= m("Entre") - 3 ? "Entre Amigos" : f >= m("Conselheiro") - 3 ? "Conselheiro" : undefined;
  const quadros = rota(CENTRO, [Foco(m("sete"), 1.5, 640, 330), Foco(m("Conselheiro"), 1.5, 500, 420)], c.dur);
  const pts = caminho(J(800, 500), [[clique, ...J(...ITEM("contatos"))]]);
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/app/contatos`} fora={<Cursor pontos={pts} cliques={[clique]} />}>
        <TelaContatos total={f >= m("sete") - 3 && !unidade} unidade={unidade} />
      </CenaNava>
      <Tarja de={m("sete") - 4} y={110}>7.176 CONTATOS</Tarja>
    </>
  );
};

const CLASSES = ["novo", "ativo", "recorrente", "VIP", "risco", "inativo"];
const Crm1: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const clique = m("CRM");
  let cartao: number | undefined;
  CLASSES.forEach((p, i) => {
    if (f >= m(p) - 3) cartao = i + 1;
  });
  // depois da última palavra, deixa a regra do Em risco na tela
  const ate = m("inativo") + 30;
  const final = f >= ate ? 5 : cartao;
  const quadros = rota(CENTRO, [Foco(m("classificação"), 1.25, 900, 220)], c.dur);
  const pts = caminho(J(800, 500), [[clique, ...J(...ITEM("crm"))]]);
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/app/crm`} fora={<Cursor pontos={pts} cliques={[clique]} />}>
        <TelaCrmNava acesoCartao={final} />
      </CenaNava>
      <Selo de={m("automática") - 4} texto="CLASSIFICAÇÃO AUTOMÁTICA" x={960} y={110} />
    </>
  );
};

// passar o mouse no ícone de informação do card mostra a regra; critérios personalizáveis
const Crm4: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const chega = m("ícone");
  const quadros = rota(CENTRO, [Foco(m("mouse"), 1.55, 1060, 230)], c.dur);
  const pts = caminho(J(900, 420), [[chega, ...J(...INFO_CARTAO(4))]]);
  const card = (de: number, rotulo: string, texto: string, top: number) => (
    <Surge de={de} style={{ left: 120, top, zIndex: 40 }}>
      <div style={{ background: "rgba(11,11,12,0.95)", border: `2px solid ${VERDE}`, borderRadius: 14, padding: "14px 26px", width: 820 }}>
        <div style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 20, letterSpacing: 3, color: VERDE }}>{rotulo}</div>
        <div style={{ ...TITULO, fontSize: 38, lineHeight: 1.15, color: "white", marginTop: 4 }}>{texto}</div>
      </div>
    </Surge>
  );
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/app/crm`} fora={<Cursor pontos={pts} />}>
        <TelaCrmNava dica={f >= chega + 2 ? 4 : undefined} acesoCartao={f >= m("VIP") - 3 ? 4 : undefined} />
      </CenaNava>
      <Tarja de={m("mouse") - 4} ate={m("personalizáveis") - 10} y={110}>PASSE O MOUSE NO ⓘ DO CARD</Tarja>
      {card(m("personalizáveis") - 4, "CRITÉRIOS", "Personalizáveis pela Simplí", 560)}
      {card(m("estudo") - 4, "DEFINIDOS A PARTIR DE", "Um estudo da base atual da Nava", 700)}
    </>
  );
};

const Crm3: React.FC<P> = ({ c }) => {
  const f = useCurrentFrame();
  const m = (p: string) => marca(c.fala, p);
  const clique = m("cliente") - 2;
  const abre = clique + 6;
  const passos: readonly (readonly [string, number, SecaoFicha])[] = [["ritmo", 0, "ritmo"], ["linha", 130, "linha"], ["atendimentos", 280, "atend"], ["serviços", 440, "serv"]];
  let rolagem = 0;
  let acesa: SecaoFicha | undefined;
  passos.forEach(([p, r, a], k) => {
    const de = m(p) - 6;
    const ant = k ? passos[k - 1][1] : 0;
    if (f >= de) {
      rolagem = interpolate(f, [de, de + 12], [ant, r], { extrapolateRight: "clamp" });
      acesa = a;
    }
  });
  const quadros = rota(CENTRO, [Foco(abre + 4, 1.06, 760, 460)], c.dur);
  const pts = caminho(J(900, 600), [[clique, ...J(...LINHA_ANDRE)]]);
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/app/crm`} fora={f < abre + 4 ? <Cursor pontos={pts} cliques={[clique]} /> : null}>
        <TelaCrmNava linha={f >= clique - 4 ? 0 : undefined} sobre={f >= abre ? <FichaCliente rolagem={rolagem} acesa={acesa} /> : null} />
      </CenaNava>
      <Tarja de={m("histórico") - 4} x={1620} y={330}>HISTÓRICO COMPLETO</Tarja>
    </>
  );
};

const Crm2: React.FC<P> = ({ c }) => {
  const m = (p: string) => marca(c.fala, p);
  const quadros = rota(CENTRO, [Foco(m("reconhecer") - 20, 1.3, 700, 560)], c.dur);
  return (
    <>
      <CenaNava quadros={quadros} url={`${URL}/app/crm`}>
        <TelaCrmNava linha={1} />
      </CenaNava>
      <Surge de={m("Trinks") - 4} style={{ left: 0, right: 0, top: 110, display: "flex", justifyContent: "center", zIndex: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, background: "rgba(11,11,12,0.95)", border: `1px solid ${VERDE}`, borderRadius: 14, padding: "14px 32px", ...TITULO, fontSize: 40, color: "white" }}>
          TRINKS <span style={{ color: VERDE }}>→</span> SIMPLÍ CRM <span style={{ fontFamily: fonteMono, fontSize: 26, color: VERDE }}>2X POR DIA</span>
        </div>
      </Surge>
      <Surge de={m("reconhecer") - 6} style={{ left: 1180, top: 430, zIndex: 40 }}>
        <div style={{ width: 560, background: "#0B141A", borderRadius: 20, padding: "22px 22px 26px", border: "1px solid #2A2F2B", boxShadow: "0 24px 60px rgba(0,0,0,0.6)", fontFamily }}>
          <div style={{ fontFamily: fonteMono, fontSize: 18, letterSpacing: 2, color: VERDE, marginBottom: 14 }}>NO WHATSAPP</div>
          <div style={{ background: "#202C33", color: "white", borderRadius: 12, padding: "12px 16px", fontSize: 26, fontWeight: 600, lineHeight: 1.35 }}>
            Oi, Bruno! Bom te ver de novo. Vai ser na Conselheiro, como sempre?
          </div>
          <div style={{ fontSize: 18, color: CINZA, marginTop: 10 }}>a IA reconhece o cliente e a unidade de costume</div>
        </div>
      </Surge>
    </>
  );
};

// ---------- encerramento
const Fim: React.FC<P> = ({ c }) => {
  const m = (p: string) => marca(c.fala, p);
  const logos = m("Bons") - 8;
  const itens = [
    [m("testem"), "Testem à vontade no Bot Piloto"],
    [m("passem"), "Nos passem os ajustes necessários"],
  ] as const;
  return (
    <Troca cortes={[logos]}>
      {[
        <AbsoluteFill key="a">
          <FotoAna arquivo="ana-verde-2.0.jpg" x={120} dur={c.dur} />
          <Surge de={4} style={{ left: 940, top: 170 }}>
            <Etiqueta>PRÓXIMOS PASSOS</Etiqueta>
            <div style={{ ...TITULO, fontSize: 66, color: "white", marginTop: 8 }}>AGORA É <span style={textoDegrade}>COM VOCÊS</span></div>
          </Surge>
          {itens.map(([de, t], i) => (
            <Surge key={t} de={de - 4} style={{ left: 940, top: 360 + i * 92 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, background: "rgba(11,11,12,0.92)", border: "1px solid rgba(60,224,30,0.5)", borderRadius: 12, padding: "12px 24px" }}>
                <span style={{ fontFamily: fonteMono, fontWeight: 700, fontSize: 26, color: VERDE }}>{i + 1}</span>
                <span style={{ ...TITULO, fontSize: 36, color: "white" }}>{t}</span>
              </div>
            </Surge>
          ))}
          <Surge de={m("eles") - 4} style={{ left: 940, top: 600 }}>
            <div style={{ fontFamily, fontWeight: 700, fontSize: 36, color: CINZA }}>Depois dos ajustes:</div>
            <div style={{ ...TITULO, fontSize: 50, ...textoDegrade }}>A IA DA NAVA NO WHATSAPP</div>
          </Surge>
        </AbsoluteFill>,
        <AbsoluteFill key="b" style={{ alignItems: "center", justifyContent: "center" }}>
          <Surge de={logos} style={{ left: 0, right: 0, top: 250, display: "flex", justifyContent: "center" }}>
            <Logos />
          </Surge>
          <Surge de={logos + 8} style={{ left: 0, right: 0, top: 640, textAlign: "center" }}>
            <div style={{ ...TITULO, fontSize: 96, color: "white" }}>BONS <span style={textoDegrade}>TESTES!</span></div>
          </Surge>
        </AbsoluteFill>,
      ]}
    </Troca>
  );
};

const TELAS = {
  "ab-1": Abertura,
  "ac-1": Acesso,
  "ac-2": ItensMenu,
  "cel-1": Cel1,
  "cel-2": Cel2,
  "faq-1": Faq1,
  "faq-2": Faq2,
  "faq-3": Faq3,
  "bot-1": Bot1,
  "bot-2": Bot2,
  "bot-3": Bot3,
  "ct-1": Contatos,
  "crm-1": Crm1,
  "crm-4": Crm4,
  "crm-3": Crm3,
  "crm-2": Crm2,
  "fim-1": Fim,
};
// a Ana aparece grande na abertura e no fim; a legenda fica ao lado da foto. No celular, ao lado do aparelho.
const SEM_PIP: Record<string, readonly [number, number]> = { "ab-1": [860, 0], "fim-1": [860, 0] };

const ORDEM: Entrada[] = [
  "ab-1",
  { cap: 1, titulo: "ACESSO" },
  "ac-1", "ac-2",
  { cap: 2, titulo: "NO CELULAR" },
  "cel-1", "cel-2",
  { cap: 3, titulo: "FAQ" },
  "faq-1", "faq-2", "faq-3",
  { cap: 4, titulo: "BOT PILOTO" },
  "bot-1", "bot-2", "bot-3",
  { cap: 5, titulo: "CONTATOS E CRM" },
  "ct-1", "crm-1", "crm-4", "crm-3", "crm-2",
  { cap: 0, titulo: "" },
  ["fim-1", 60],
];

// Linha do tempo enxuta: cada cena termina pouco depois da última palavra (o mp3 tem ~0,4 s de
// silêncio no fim) e a cartela é curta, para não deixar buracos entre as falas.
const POS = 6;
const CARTELA_CURTA = 36;
const montar = (v: Vozes, ordem: readonly Entrada[]) => {
  const itens: Item[] = [];
  let f = 0;
  let cap: Capitulo | null = null;
  for (const o of ordem) {
    if (typeof o === "object" && "cap" in o) {
      if (o.cap === 0) {
        cap = null;
        continue;
      }
      cap = o;
      itens.push({ tipo: "cartela", de: f, dur: CARTELA_CURTA, cap: o });
      f += CARTELA_CURTA;
      continue;
    }
    const [id, extra] = typeof o === "string" ? [o, 0] : o;
    const fala = v[id];
    const fim = fala.palavras[fala.palavras.length - 1][1];
    const dur = ANTES + Math.ceil(fim * FPS) + POS + extra;
    itens.push({ tipo: "fala", c: { id, de: f, dur, fala, extra }, cap });
    f += dur;
  }
  return { itens, duracao: f };
};
const ROTEIRO = montar(vozes as unknown as Vozes, ORDEM);
export const DURACAO_BOAS_VINDAS = ROTEIRO.duracao;
export const INICIOS = Object.fromEntries(ROTEIRO.itens.map((i) => (i.tipo === "fala" ? [i.c.id, i.c.de] : [`cap${i.cap.cap}`, i.de])));
export const BoasVindasNava: React.FC = () => <Montagem itens={ROTEIRO.itens} duracao={ROTEIRO.duracao} telas={TELAS} pastaVoz="voz" semPip={SEM_PIP} />;
