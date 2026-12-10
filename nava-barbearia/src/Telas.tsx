import type React from "react";
import { Img, staticFile } from "remotion";
import { ALTURA, Camera, LARGURA, type Quadro } from "../../manuais simplí/agentic-office/edicao/src/agentic/App";
import { CORES_CLASSE } from "../../manuais simplí/agentic-office/edicao/src/crm/TelasVenda";
import { ALTURA_CRM, BotaoCrm, CartaoCrm, COR_CRM, DEGRADE_ATIVO, FONTE_CRM, Icone, LARGURA_CRM, LATERAL_CRM, SeletorCrm } from "../../manuais simplí/agentic-office/edicao/src/crm/Kit";

// Telas do Simplí CRM da Nava Barbearia, recriadas a partir da conta real (menu, cabeçalhos e
// números). Nomes e telefones de clientes são fictícios: os reais não aparecem no vídeo.

export const BARRA = 44;
export const K = LARGURA / LARGURA_CRM;
// ponto da tela do CRM em coordenadas da janela (câmera e cursor)
export const J = (x: number, y: number): [number, number] => [x * K, BARRA + y * K];

// ---------- janela do navegador com o endereço na barra
const JanelaNava: React.FC<{ readonly url: string; readonly children: React.ReactNode }> = ({ url, children }) => (
  <div style={{ position: "absolute", width: LARGURA, height: ALTURA, borderRadius: 14, overflow: "hidden", boxShadow: "0 24px 70px rgba(0,0,0,0.55)", background: "#FFFFFF" }}>
    <div style={{ height: BARRA, background: "#E9ECEF", display: "flex", alignItems: "center", gap: 8, padding: "0 18px" }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
        <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />
      ))}
      <div style={{ marginLeft: 22, height: 28, width: 620, borderRadius: 14, background: "#FFFFFF", display: "flex", alignItems: "center", gap: 8, padding: "0 14px", fontFamily: FONTE_CRM, fontSize: 15, color: "#344054" }}>
        <Icone nome="cadeado" tam={13} cor="#667085" /> {url}
      </div>
    </div>
    <div style={{ transform: `scale(${K})`, transformOrigin: "0 0" }}>{children}</div>
  </div>
);

export const CenaNava: React.FC<{ readonly quadros: readonly Quadro[]; readonly url: string; readonly fora?: React.ReactNode; readonly children: React.ReactNode }> = ({ quadros, url, fora, children }) => (
  <Camera quadros={quadros}>
    <JanelaNava url={url}>{children}</JanelaNava>
    {fora}
  </Camera>
);

const VERDE_ACESO = "#10B981";

// ---------- menu da Nava, como na conta real
const MENU = [
  ["dashboard", "Dashboard", "dashboard"],
  ["kanban", "Kanban", "kanban"],
  ["automacao", "Automação", "automacao"],
  ["relacionamento", "Relacionam...", "coracao", ">"],
  ["conexoes", "Conexões", "conexoes", ">"],
  ["contatos", "Contatos", "contatos"],
  ["agente", "Agente de IA", "brilho"],
  ["bot", "BOT piloto", "robo"],
  ["crm", "CRM", "pessoa"],
  ["eventos", "Eventos", "eventos"],
  ["relatorios", "Relatórios", "relatorios"],
] as const;
const RODAPE = [
  ["olho", "Ocultar valores"],
  ["etiqueta", "Tags"],
  ["ajuda", "FAQ"],
  ["config", "Configurações"],
  ["sair", "Sair"],
] as const;
// centro de cada item do menu (coordenadas da tela do CRM), para o cursor
export const ITEM = (id: string): [number, number] => [70, 96 + 40 * MENU.findIndex((m) => m[0] === id)];
export const ITEM_FAQ: [number, number] = [60, ALTURA_CRM - 204 + 7 + 38 * 2 + 19];

const MenuNava: React.FC<{ readonly ativo: string; readonly acesos?: readonly string[] }> = ({ ativo, acesos = [] }) => (
  <div style={{ width: LATERAL_CRM, height: "100%", background: "#FFFFFF", display: "flex", flexDirection: "column", flexShrink: 0, borderRight: `1px solid ${COR_CRM.borda}` }}>
    <div style={{ height: 64, display: "flex", alignItems: "center", paddingLeft: 13, flexShrink: 0 }}>
      <Img src={staticFile("midia/logo-simpli-crm-claro.png")} style={{ height: 31 }} />
    </div>
    <div style={{ flex: 1, paddingTop: 12 }}>
      {MENU.map(([id, nome, icone, seta]) => (
        <div
          key={id}
          style={{ display: "flex", alignItems: "center", gap: 11, height: 36, margin: "2px 8px", paddingLeft: 10, paddingRight: 12, borderRadius: 7, fontSize: 15, color: ativo === id ? "#FFFFFF" : "#344054", background: ativo === id ? DEGRADE_ATIVO : "transparent", ...(acesos.includes(id) ? { boxShadow: `0 0 0 3px ${VERDE_ACESO}`, background: "#F0FDF4" } : {}) }}
        >
          <Icone nome={icone} tam={19} />
          <span style={{ flex: 1 }}>{nome}</span>
          {seta ? <span style={{ display: "flex", transform: "rotate(-90deg)" }}><Icone nome="seta" tam={13} cor="#667085" /></span> : null}
        </div>
      ))}
    </div>
    <div style={{ borderTop: `1px solid ${COR_CRM.borda}`, padding: "7px 0", flexShrink: 0 }}>
      {RODAPE.map(([icone, nome]) => {
        const a = nome === "FAQ" && ativo === "faq";
        const luz = nome === "FAQ" && acesos.includes("faq");
        return (
          <div key={nome} style={{ display: "flex", alignItems: "center", gap: 11, height: 38, margin: "0 8px", paddingLeft: 10, borderRadius: 7, fontSize: 15.5, color: a ? "#101828" : "#667085", fontWeight: a ? 600 : 400, ...(luz ? { boxShadow: `0 0 0 3px ${VERDE_ACESO}`, background: "#F0FDF4", color: "#101828" } : {}) }}>
            <Icone nome={icone} tam={19} /> {nome}
          </div>
        );
      })}
    </div>
  </div>
);

export const TelaNava: React.FC<{ readonly ativo: string; readonly acesos?: readonly string[]; readonly semMargem?: boolean; readonly children: React.ReactNode }> = ({ ativo, acesos, semMargem, children }) => (
  <div style={{ position: "relative", width: LARGURA_CRM, height: ALTURA_CRM, background: COR_CRM.fundo, display: "flex", fontFamily: FONTE_CRM, color: COR_CRM.texto, overflow: "hidden" }}>
    <MenuNava ativo={ativo} acesos={acesos} />
    <div style={{ flex: 1, minWidth: 0, height: "100%", padding: semMargem ? 0 : "34px 34px", overflow: "hidden", position: "relative" }}>{children}</div>
  </div>
);

const aceso = (sim: boolean): React.CSSProperties => (sim ? { boxShadow: `0 0 0 3px ${VERDE_ACESO}`, background: "#F0FDF4" } : {});

// ---------- login
export const TelaLogin: React.FC<{ readonly email?: string; readonly senha?: number; readonly botao?: boolean }> = ({ email = "", senha = 0, botao }) => (
  <div style={{ width: LARGURA_CRM, height: ALTURA_CRM, background: COR_CRM.fundo, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE_CRM, color: COR_CRM.texto }}>
    <CartaoCrm estilo={{ width: 470, padding: "44px 46px" }}>
      <Img src={staticFile("midia/logo-simpli-crm-claro.png")} style={{ height: 44, display: "block", margin: "0 auto 30px" }} />
      <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Entrar</div>
      <div style={{ fontSize: 14.5, color: COR_CRM.suave, marginBottom: 24 }}>Use o seu e-mail e senha de acesso.</div>
      {[
        ["E-mail", email || "seu@email.com", !email],
        ["Senha", "•".repeat(senha) || "••••••••", senha === 0],
      ].map(([r, v, vazio]) => (
        <div key={String(r)} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{r}</div>
          <div style={{ height: 44, border: `1px solid ${COR_CRM.borda}`, borderRadius: 8, display: "flex", alignItems: "center", padding: "0 14px", fontSize: 15.5, color: vazio ? COR_CRM.apagado : COR_CRM.texto }}>{v}</div>
        </div>
      ))}
      <div style={{ height: 46, marginTop: 24, borderRadius: 8, background: DEGRADE_ATIVO, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 600, ...(botao ? { boxShadow: `0 0 0 3px ${VERDE_ACESO}` } : {}) }}>Entrar</div>
    </CartaoCrm>
  </div>
);
export const BOTAO_ENTRAR: [number, number] = [LARGURA_CRM / 2, 640];

// ---------- FAQ da Nava: as 14 perguntas do guia de testes
export const PERGUNTAS = [
  "Quais serviços e valores da Unidade Entre Amigos?",
  "Quais serviços e valores da Unidade Conselheiro Aguiar?",
  "Quais profissionais atendem na Unidade Entre Amigos?",
  "Quais profissionais atendem na Unidade Conselheiro Aguiar?",
  "Qual o horário de funcionamento da Nava?",
  "Onde fica a Unidade Conselheiro Aguiar?",
  "Onde fica a Unidade Entre Amigos?",
  "Quais formas de pagamento a Nava aceita?",
  "O que a Nava oferece além do corte?",
  "Como agendar pelo App Nava?",
  "O que é o Dia do Noivo?",
  "A Nava atende eventos corporativos?",
  "Como trabalhar na Nava?",
  "Redes sociais e site da Nava",
];
export const LINHA_FAQ = 45;
export const TOPO_FAQ = 172; // y (tela do CRM) do centro da primeira pergunta
// respostas abertas no vídeo: a origem aparece sempre no final
const RESPOSTAS: Record<number, { readonly itens: readonly (readonly [string, string])[]; readonly origem: "Trinks" | "Simplí" }> = {
  0: { itens: [["Corte", "R$ 90"], ["Barba", "R$ 65"], ["Corte Infantil (até 8 anos)", "R$ 100"], ["Luzes", "a partir de R$ 250"]], origem: "Trinks" },
  8: { itens: [["Espaço Kids", ""], ["Bar", ""], ["Moda", ""]], origem: "Simplí" },
};
const COR_ORIGEM = { Trinks: ["#EFF6FF", "#1D4ED8", "#93C5FD"], Simplí: ["#ECFDF3", "#047857", "#6EE7B7"] } as const;
export const TelaFaqNava: React.FC<{ readonly acesas?: readonly number[]; readonly aberta?: number; readonly lapis?: "ok" | "proibido"; readonly origemAcesa?: boolean; readonly acesos?: readonly string[] }> = ({ acesas = [], aberta, lapis, origemAcesa, acesos }) => (
  <TelaNava ativo="faq" acesos={acesos}>
    <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 18 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, color: COR_CRM.suave }}>Base de Conhecimento</div>
        <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.25 }}>FAQ — Perguntas Frequentes</div>
        <div style={{ fontSize: 15, color: COR_CRM.suave, marginTop: 2, maxWidth: 700 }}>Cadastre perguntas, respostas e documentos (PDF ou Markdown) para o Agente de IA atender clientes automaticamente.</div>
      </div>
      <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
        <BotaoCrm icone="arquivo">Ver arquivados</BotaoCrm>
        <BotaoCrm icone="mais" primario>Nova pergunta</BotaoCrm>
      </div>
    </div>
    <CartaoCrm estilo={{ padding: "6px 26px" }}>
      {PERGUNTAS.map((p, i) => {
        const r = aberta === i ? RESPOSTAS[i] : undefined;
        return (
          <div key={p}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, height: LINHA_FAQ - 1, borderBottom: `1px solid ${COR_CRM.borda}`, margin: "0 -14px", padding: "0 14px", borderRadius: 8, ...aceso(acesas.includes(i)) }}>
              <span style={{ display: "flex", transform: r ? "none" : "rotate(-90deg)" }}><Icone nome="seta" tam={15} cor="#344054" /></span>
              <span style={{ fontSize: 16, fontWeight: 600, flex: 1 }}>{p}</span>
            </div>
            {r ? (
              <div style={{ padding: "14px 30px", borderBottom: `1px solid ${COR_CRM.borda}`, background: "#FAFBFB" }}>
                <div style={{ display: "flex", gap: 40, height: 24, alignItems: "center" }}>
                  {r.itens.map(([a, b]) => (
                    <div key={a} style={{ fontSize: 15.5 }}><span style={{ fontWeight: 600 }}>{a}</span>{b ? <span style={{ color: COR_CRM.suave }}> · {b}</span> : null}</div>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", height: 38, marginTop: 12, borderTop: `1px dashed ${COR_CRM.borda}`, paddingTop: 8 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 600, padding: "4px 12px", borderRadius: 999, background: COR_ORIGEM[r.origem][0], color: COR_ORIGEM[r.origem][1], border: `1px solid ${COR_ORIGEM[r.origem][2]}`, ...(origemAcesa ? { boxShadow: `0 0 0 3px ${VERDE_ACESO}` } : {}) }}>
                    <Icone nome="info" tam={13} cor={COR_ORIGEM[r.origem][1]} /> Fonte: {r.origem}
                  </span>
                  <span style={{ flex: 1 }} />
                  <BotaoCrm icone="lapis" estilo={lapis ? { boxShadow: `0 0 0 3px ${lapis === "ok" ? VERDE_ACESO : "#EF4444"}` } : undefined}>Editar</BotaoCrm>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </CartaoCrm>
  </TelaNava>
);
// botão Editar e selo de origem da resposta aberta (tela do CRM)
export const EDITAR = (i: number): [number, number] => [1478, TOPO_FAQ + LINHA_FAQ * i + 99];
export const ORIGEM = (i: number): [number, number] => [372, TOPO_FAQ + LINHA_FAQ * i + 99];

// ---------- Dashboard da Nava (vazio, como na conta)
export const TelaDashboard: React.FC<{ readonly acesos?: readonly string[] }> = ({ acesos }) => (
  <TelaNava ativo="dashboard" acesos={acesos}>
    <div style={{ display: "flex", alignItems: "center", marginBottom: 22 }}>
      <div style={{ flex: 1, fontSize: 24, fontWeight: 700 }}>Dashboard</div>
      <div style={{ display: "flex", background: "#FFFFFF", border: `1px solid ${COR_CRM.borda}`, borderRadius: 9, padding: 4, gap: 4, fontSize: 15 }}>
        {["Hoje", "Mês", "Personalizado"].map((t, i) => <span key={t} style={{ padding: "6px 14px", borderRadius: 6, background: i === 0 ? "#101828" : "transparent", color: i === 0 ? "#FFFFFF" : COR_CRM.suave }}>{t}</span>)}
      </div>
    </div>
    <CartaoCrm estilo={{ height: 330, padding: "20px 24px", marginBottom: 22, position: "relative" }}>
      <div style={{ fontSize: 15, fontWeight: 600 }}>Atendimentos por canal (por hora)</div>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, color: COR_CRM.suave }}>Nenhum atendimento no período</div>
    </CartaoCrm>
    <div style={{ display: "flex", gap: 16 }}>
      {[["robo", "Agente atendendo", "#F3E8FF", "#7C3AED"], ["telefone", "Aguardando humano", "#FEF3C7", "#D97706"], ["pessoa", "Humano atendendo", "#D1FAE5", "#059669"], ["check", "Resolvidos", "#E0F2FE", "#0284C7"]].map(([i, t, f, c]) => (
        <CartaoCrm key={t} estilo={{ flex: 1, height: 90, display: "flex", alignItems: "center", gap: 14, padding: "0 20px" }}>
          <div style={{ width: 46, height: 46, borderRadius: 10, background: f, display: "flex", alignItems: "center", justifyContent: "center" }}><Icone nome={i} tam={20} cor={c} /></div>
          <div><div style={{ fontSize: 14.5, color: "#475467" }}>{t}</div><div style={{ fontSize: 22, fontWeight: 700 }}>0</div></div>
        </CartaoCrm>
      ))}
    </div>
  </TelaNava>
);

// ---------- BOT piloto
export type MsgBot = { quem: "voce" | "ia"; texto: string };
export const LIXEIRA: [number, number] = [LARGURA_CRM - 34, 40];
export const ANEXO: [number, number] = [LATERAL_CRM + 30, ALTURA_CRM - 38];
export const MICROFONE: [number, number] = [LARGURA_CRM - 76, ALTURA_CRM - 38];
export const TelaBotPiloto: React.FC<{ readonly msgs?: readonly MsgBot[]; readonly digitando?: string; readonly pensando?: boolean; readonly acesoLixeira?: boolean; readonly acesoMidia?: "audio" | "foto" }> = ({ msgs = [], digitando = "", pensando, acesoLixeira, acesoMidia }) => (
  <TelaNava ativo="bot" semMargem>
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ height: 78, background: "#FFFFFF", borderBottom: `1px solid ${COR_CRM.borda}`, display: "flex", alignItems: "center", gap: 14, padding: "0 18px", flexShrink: 0 }}>
        <div style={{ width: 38, height: 38, borderRadius: 19, background: "#D1FAE5", display: "flex", alignItems: "center", justifyContent: "center" }}><Icone nome="robo" tam={19} cor="#065F46" /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 17, fontWeight: 700 }}>BOT piloto</div>
          <div style={{ fontSize: 13.5, color: COR_CRM.suave }}>
            Teste da IA — empresa: <span style={{ color: COR_CRM.verdeEscuro, fontWeight: 600 }}>Nava Barbearia</span> (nava-barbearia)
          </div>
        </div>
        <div style={{ width: 40, height: 40, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", ...(acesoLixeira ? { boxShadow: `0 0 0 3px ${VERDE_ACESO}`, background: "#F0FDF4" } : {}) }}>
          <Icone nome="lixeira" tam={20} cor="#98A2B3" />
        </div>
      </div>
      <div style={{ flex: 1, background: COR_CRM.fundo, padding: "30px 60px", display: "flex", flexDirection: "column", gap: 16, justifyContent: msgs.length ? "flex-start" : "center" }}>
        {msgs.length === 0 && !pensando ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 16, color: "#475467" }}>
              Converse com a IA de <span style={{ color: COR_CRM.verdeEscuro, fontWeight: 600 }}>nava-barbearia</span> para testar as respostas.
            </div>
            <div style={{ fontSize: 13.5, color: COR_CRM.suave, marginTop: 6 }}>Pode enviar texto, gravar áudio ou anexar imagem.</div>
          </div>
        ) : null}
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.quem === "voce" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: 560, padding: "12px 16px", borderRadius: 14, fontSize: 17, lineHeight: 1.45, background: m.quem === "voce" ? "#D1FAE5" : "#FFFFFF", border: m.quem === "voce" ? "none" : `1px solid ${COR_CRM.borda}`, boxShadow: "0 1px 2px rgba(16,24,40,0.06)" }}>
              {m.quem === "ia" ? <div style={{ fontSize: 12.5, fontWeight: 600, color: COR_CRM.verdeEscuro, marginBottom: 3 }}>IA da Nava</div> : null}
              {m.texto}
            </div>
          </div>
        ))}
        {pensando ? (
          <div style={{ display: "flex", gap: 6, background: "#FFFFFF", border: `1px solid ${COR_CRM.borda}`, borderRadius: 14, padding: "14px 18px", alignSelf: "flex-start" }}>
            {[0, 1, 2].map((k) => <div key={k} style={{ width: 8, height: 8, borderRadius: 4, background: "#98A2B3" }} />)}
          </div>
        ) : null}
      </div>
      <div style={{ height: 76, background: "#FFFFFF", borderTop: `1px solid ${COR_CRM.borda}`, display: "flex", alignItems: "center", gap: 14, padding: "0 16px", flexShrink: 0 }}>
        <div style={{ padding: 6, borderRadius: 8, ...(acesoMidia === "foto" ? { boxShadow: `0 0 0 3px ${VERDE_ACESO}` } : {}) }}><Icone nome="anexo" tam={20} cor="#475467" /></div>
        <div style={{ flex: 1, height: 46, border: `1px solid ${COR_CRM.borda}`, borderRadius: 10, display: "flex", alignItems: "center", padding: "0 14px", fontSize: 16.5, color: digitando ? COR_CRM.texto : COR_CRM.apagado }}>
          {digitando || "Escreva uma mensagem...  (Enter envia)"}
        </div>
        <div style={{ padding: 6, borderRadius: 8, ...(acesoMidia === "audio" ? { boxShadow: `0 0 0 3px ${VERDE_ACESO}` } : {}) }}><Icone nome="microfone" tam={20} cor="#475467" /></div>
        <div style={{ width: 44, height: 44, borderRadius: 9, background: "#34D399", display: "flex", alignItems: "center", justifyContent: "center" }}><Icone nome="enviar" tam={19} cor="#FFFFFF" /></div>
      </div>
    </div>
  </TelaNava>
);

// ---------- Contatos (nomes e telefones fictícios)
const CONTATOS = [
  ["Bruno Tavares", "(81) 90000-1123", "Conselheiro"],
  ["Caio Menezes", "(81) 90000-2287", "Conselheiro"],
  ["Diego Albuquerque", "(81) 90000-3341", "Entre Amigos"],
  ["Eduardo Pires", "(81) 90000-4415", "Conselheiro"],
  ["Felipe Arruda", "(81) 90000-5562", "Entre Amigos"],
  ["Gustavo Lins", "(81) 90000-6608", "Conselheiro"],
  ["Henrique Moura", "(81) 90000-7734", "Entre Amigos"],
  ["Igor Batista", "(81) 90000-8851", "Conselheiro"],
  ["João Pedro Sales", "(81) 90000-9907", "Entre Amigos"],
] as const;
const COR_UNIDADE: Record<string, [string, string, string]> = {
  Conselheiro: ["#ECFDF3", "#16A34A", "#22C55E"],
  "Entre Amigos": ["#EFF6FF", "#2563EB", "#3B82F6"],
};
const CORES_AVATAR = [["#FEF3C7", "#B45309"], ["#E0F2FE", "#0369A1"], ["#F3E8FF", "#7C3AED"], ["#FFE4E6", "#BE123C"], ["#DCFCE7", "#15803D"]];
export const TelaContatos: React.FC<{ readonly total?: boolean; readonly unidade?: string }> = ({ total, unidade }) => (
  <TelaNava ativo="contatos">
    <div style={{ background: "#FFFFFF", borderBottom: `1px solid ${COR_CRM.borda}`, padding: "10px 16px 12px", marginBottom: 16 }}>
      <div style={{ fontSize: 19, fontWeight: 700 }}>Contatos</div>
      <div style={{ fontSize: 13, color: COR_CRM.suave }}>Cadastro de clientes, fornecedores e transportadoras</div>
    </div>
    <div style={{ display: "flex", gap: 9, alignItems: "center", background: "#FFFFFF", padding: 12, marginBottom: 18 }}>
      <div style={{ flex: 1, height: 38, border: `1px solid ${COR_CRM.borda}`, borderRadius: 7, display: "flex", alignItems: "center", gap: 7, padding: "0 11px", fontSize: 14.5, color: COR_CRM.suave }}><Icone nome="busca" tam={14} /> Buscar nome, telefone, email...</div>
      <SeletorCrm texto="Todos os tipos" />
      <BotaoCrm icone="calendario">Data</BotaoCrm>
      <BotaoCrm icone="filtro">Atendente</BotaoCrm>
      <BotaoCrm icone="mais" estilo={{ background: "#16A34A", color: "#FFFFFF", border: "none" }}>Novo Contato</BotaoCrm>
      <BotaoCrm icone="documento">Importar</BotaoCrm>
      <BotaoCrm icone="documento">Exportar</BotaoCrm>
    </div>
    <div style={{ display: "flex", background: "#FFFFFF", border: `1px solid ${COR_CRM.borda}`, borderRadius: 10, overflow: "hidden" }}>
      <div style={{ width: 205, borderRight: `1px solid ${COR_CRM.borda}`, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, height: 42, padding: "0 12px", fontSize: 14, fontWeight: 600, borderBottom: `1px solid ${COR_CRM.borda}` }}><Icone nome="etiqueta" tam={14} /> Tags <span style={{ color: COR_CRM.suave, fontWeight: 400 }}>2</span></div>
        {[
          ["Todos os contatos", "7.176", ""],
          ["Conselheiro", "3.866", "Conselheiro"],
          ["Entre Amigos", "3.310", "Entre Amigos"],
        ].map(([n, q, u]) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, height: 40, margin: "2px 6px", padding: "0 8px", borderRadius: 7, fontSize: 15, color: u ? "#344054" : "#16A34A", background: !u ? "#F0FDF4" : "transparent", ...aceso(!!u && unidade === u) }}>
            {u ? <span style={{ width: 9, height: 9, borderRadius: 5, background: COR_UNIDADE[u][2] }} /> : null}
            <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{n}</span>
            <span style={{ fontSize: 11, fontWeight: 600, padding: "1px 6px", borderRadius: 999, background: u ? COR_UNIDADE[u][0] : "#DCFCE7", color: u ? COR_UNIDADE[u][1] : "#15803D" }}>{q}</span>
          </div>
        ))}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, height: 42, padding: "0 16px", borderBottom: `1px solid ${COR_CRM.borda}` }}>
          <span style={{ width: 16, height: 16, borderRadius: 4, border: "1.5px solid #98A2B3" }} />
          <span style={{ fontSize: 12.5, fontWeight: 600, color: "#475467", letterSpacing: 0.5, padding: "3px 6px", borderRadius: 6, ...aceso(!!total) }}>7.176 CONTATOS</span>
        </div>
        {CONTATOS.map(([n, t, u], i) => {
          const dim = unidade && unidade !== u;
          return (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 12, height: 55, padding: "0 16px", borderBottom: `1px solid ${COR_CRM.borda}`, opacity: dim ? 0.35 : 1 }}>
              <span style={{ width: 16, height: 16, borderRadius: 4, border: "1.5px solid #98A2B3" }} />
              <div style={{ width: 30, height: 30, borderRadius: 15, background: CORES_AVATAR[i % 5][0], color: CORES_AVATAR[i % 5][1], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>{n[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14.5, fontWeight: 600 }}>{n}</div>
                <div style={{ fontSize: 12.5, color: COR_CRM.suave }}>{t}</div>
              </div>
              <Icone nome="chat" tam={15} cor="#667085" />
              <span style={{ width: 20 }} />
              <div style={{ textAlign: "right", width: 170 }}>
                <span style={{ fontSize: 11.5, padding: "1px 7px", borderRadius: 5, border: `1px solid ${COR_UNIDADE[u][2]}`, background: COR_UNIDADE[u][0], color: COR_UNIDADE[u][1] }}>{u}</span>{" "}
                <span style={{ fontSize: 11.5, padding: "1px 7px", borderRadius: 5, border: "1px solid #93C5FD", color: "#2563EB" }}>Cliente</span>
                <div style={{ fontSize: 11.5, color: COR_CRM.suave, marginTop: 2 }}>02/12/2026</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </TelaNava>
);

// ---------- CRM Clientes da Nava: números reais das classificações (03/12/2026), clientes fictícios
export const CARTOES_NAVA = [
  ["7.994", "Total", "#101828", "#EAECEF", ""],
  ["358", "Novos", "#0284C7", "#E0F2FE", "Cadastrados há menos de 90 dias sem visita, ou com 1 visita nos últimos 60 dias."],
  ["330", "Ativos", "#059669", "#D1FAE5", "De 2 a 4 visitas, a última nos últimos 60 dias."],
  ["829", "Recorrentes", "#7C3AED", "#F3E8FF", "5 visitas ou mais, a última nos últimos 60 dias."],
  ["226", "VIP", "#D97706", "#FEF3C7", "Clientes com 13 ou mais atendimentos e R$ 1.500 ou mais gastos nos últimos 12 meses, e que não estão em risco nem inativos."],
  ["325", "Em risco", "#EA580C", "#FFEDD5", "Última visita entre 60 e 90 dias atrás."],
  ["5.926", "Inativos", "#475467", COR_CRM.cinza, "Última visita há mais de 90 dias."],
] as const;
const CLIENTES = [
  ["André Castro", "Recorrente", "+5581900001021", "16", "R$ 1.420,00", "28/11/2026"],
  ["Bruno Tavares", "Vip", "+5581900001123", "16", "R$ 2.340,00", "28/11/2026"],
  ["Caio Menezes", "Ativo", "+5581900002287", "3", "R$ 375,00", "14/11/2026"],
  ["Daniel Rocha", "Novo", "+5581900003390", "1", "R$ 90,00", "25/11/2026"],
  ["Eduardo Pires", "Em Risco", "+5581900004415", "4", "R$ 520,00", "12/09/2026"],
  ["Fábio Nunes", "Inativo", "+5581900005078", "2", "R$ 180,00", "03/04/2026"],
  ["Felipe Arruda", "Recorrente", "+5581900005562", "7", "R$ 945,00", "30/11/2026"],
  ["Gustavo Lins", "Ativo", "+5581900006608", "2", "R$ 245,00", "19/11/2026"],
] as const;
const Classe: React.FC<{ readonly c: string }> = ({ c }) => (
  <span style={{ display: "inline-block", background: CORES_CLASSE[c][0], color: CORES_CLASSE[c][1], fontSize: 12, fontWeight: 600, padding: "2px 10px", borderRadius: 999 }}>{c}</span>
);
export const TelaCrmNava: React.FC<{ readonly acesoCartao?: number; readonly dica?: number; readonly linha?: number; readonly sobre?: React.ReactNode }> = ({ acesoCartao, dica, linha, sobre }) => {
  const grade = "26px 2.4fr 1.1fr 1.4fr .7fr 1.1fr 1fr";
  return (
    <TelaNava ativo="crm">
      <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 21, fontWeight: 700, marginBottom: 14 }}><Icone nome="pessoa" tam={20} /> CRM Clientes</div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        {CARTOES_NAVA.map(([n, r, c, f, regra], i) => (
          <div key={r} style={{ position: "relative", flex: 1, height: 100, boxSizing: "border-box", background: i === 0 ? "#E4E6E6" : "#FFFFFF", border: i === 0 ? "2px solid #101828" : acesoCartao === i ? `3px solid ${VERDE_ACESO}` : `1px solid ${COR_CRM.borda}`, borderRadius: 12, padding: "10px 13px" }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: f, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 3 }}><Icone nome="contatos" tam={14} cor={c} /></div>
            <div style={{ fontSize: 20, fontWeight: 700, color: c, lineHeight: 1.15 }}>{n}</div>
            <div style={{ fontSize: 12, color: COR_CRM.suave }}>{r}</div>
            <div style={{ position: "absolute", right: 8, top: 8 }}><Icone nome="info" tam={13} cor={COR_CRM.apagado} /></div>
            {dica === i && regra ? (
              <div style={{ position: "absolute", top: 24, right: -2, width: 230, background: "#FFFFFF", border: `1px solid ${COR_CRM.borda}`, borderRadius: 8, boxShadow: "0 8px 24px rgba(16,24,40,0.18)", padding: "9px 12px", fontSize: 13.5, lineHeight: 1.45, color: "#344054", zIndex: 5 }}>{regra}</div>
            ) : null}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, borderBottom: `1px solid ${COR_CRM.borda}`, marginBottom: 14 }}>
        {["Clientes", "Pesquisa de Serviço", "Pesquisa por Período"].map((t, i) => <div key={t} style={{ padding: "8px 15px", fontSize: 15.5, color: i === 0 ? COR_CRM.texto : COR_CRM.suave, borderBottom: i === 0 ? "2px solid #101828" : "2px solid transparent", marginBottom: -1 }}>{t}</div>)}
      </div>
      <div style={{ display: "flex", gap: 9, alignItems: "center", marginBottom: 12 }}>
        <div style={{ flex: 1, height: 38, border: `1px solid ${COR_CRM.borda}`, borderRadius: 7, background: "#FFFFFF", display: "flex", alignItems: "center", gap: 7, padding: "0 11px", fontSize: 14.5, color: COR_CRM.suave }}><Icone nome="busca" tam={14} /> Buscar por nome...</div>
        <SeletorCrm texto="Todos os profissionais" />
        <SeletorCrm texto="Todas as unidades" />
        <SeletorCrm texto="Todas classificações" />
        <span style={{ fontSize: 13, color: COR_CRM.suave }}>7.994 clientes</span>
        <BotaoCrm icone="anexo">Exportar</BotaoCrm>
      </div>
      <CartaoCrm estilo={{ overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: grade, padding: "10px 16px", fontSize: 13, fontWeight: 600, color: "#475467", borderBottom: `1px solid ${COR_CRM.borda}` }}>
          <span style={{ width: 15, height: 15, borderRadius: 3, border: "1.5px solid #98A2B3" }} /><span>Cliente</span><span>Classificação</span><span>Telefone</span><span style={{ textAlign: "right" }}>Atendimentos</span><span style={{ textAlign: "right" }}>Total Gasto</span><span style={{ textAlign: "right" }}>Último Atendimento</span>
        </div>
        {CLIENTES.map(([n, cl, t, q, v, u], i) => (
          <div key={n} style={{ display: "grid", gridTemplateColumns: grade, alignItems: "center", height: 46, padding: "0 16px", fontSize: 14.5, borderBottom: `1px solid ${COR_CRM.borda}`, background: linha === i ? "#F0FDF4" : "#FFFFFF" }}>
            <span style={{ width: 15, height: 15, borderRadius: 3, border: "1.5px solid #98A2B3" }} /><span style={{ fontWeight: 500 }}>{n}</span><span><Classe c={cl} /></span><span>{t}</span>
            <span style={{ textAlign: "right", fontWeight: 600 }}>{q}</span><span style={{ textAlign: "right", fontFamily: "monospace" }}>{v}</span><span style={{ textAlign: "right", color: COR_CRM.suave }}>{u}</span>
          </div>
        ))}
      </CartaoCrm>
      {sobre}
    </TelaNava>
  );
};

export const LINHA_ANDRE: [number, number] = [420, 366];

// ---------- ficha do cliente (como no sistema): indicadores, ritmo de retorno, linha do tempo,
// atendimentos e serviços. Cliente fictício.
const ATENDIMENTOS = [
  ["#300418226", "28/11/2026", "R$ 90,00"],
  ["#299102874", "16/11/2026", "R$ 155,00"],
  ["#297734105", "04/11/2026", "R$ 90,00"],
  ["#296318552", "23/10/2026", "R$ 65,00"],
  ["#294870031", "10/10/2026", "R$ 90,00"],
  ["#293502219", "29/09/2026", "R$ 135,00"],
] as const;
const SERVICOS_CLIENTE = [
  ["Corte", "Cabelo", "28/11/2026", "9", "R$ 810,00"],
  ["Barba", "Barba", "16/11/2026", "6", "R$ 390,00"],
  ["Depilação - Nariz", "Depilação", "23/10/2026", "4", "R$ 200,00"],
  ["Café Expresso - P", "Produto", "16/11/2026", "5", "R$ 20,00"],
] as const;
export type SecaoFicha = "ritmo" | "linha" | "atend" | "serv";
const Secao: React.FC<{ readonly icone: string; readonly titulo: string; readonly nota?: string; readonly acesa?: boolean; readonly children: React.ReactNode }> = ({ icone, titulo, nota, acesa, children }) => (
  <div style={{ marginTop: 22, borderRadius: 12, padding: acesa ? 8 : 0, margin: acesa ? "14px -8px 0" : "22px 0 0", ...(acesa ? { boxShadow: `0 0 0 3px ${VERDE_ACESO}`, background: "#F0FDF4" } : {}) }}>
    <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 15, fontWeight: 600, marginBottom: 10 }}>
      <Icone nome={icone} tam={15} /> {titulo} {nota ? <span style={{ fontSize: 12.5, fontWeight: 400, color: COR_CRM.suave }}>— {nota}</span> : null}
    </div>
    {children}
  </div>
);
const Celula: React.FC<{ readonly children: React.ReactNode; readonly d?: boolean; readonly cor?: string; readonly mono?: boolean }> = ({ children, d, cor, mono }) => (
  <span style={{ textAlign: d ? "right" : "left", color: cor, fontFamily: mono ? "monospace" : undefined }}>{children}</span>
);
export const FichaCliente: React.FC<{ readonly rolagem?: number; readonly acesa?: SecaoFicha }> = ({ rolagem = 0, acesa }) => {
  const gradeA = "1.3fr 1fr 1.5fr 1.3fr 1fr .5fr";
  const gradeS = "2fr 1.2fr 1.2fr .6fr 1.1fr";
  const linhaT = { display: "grid", columnGap: 14, alignItems: "center", height: 36, padding: "0 14px", fontSize: 14, borderTop: `1px solid ${COR_CRM.borda}` } as const;
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(16,24,40,0.45)", zIndex: 20 }}>
      <div style={{ position: "absolute", left: 300, top: 30, width: 800, height: 838, background: "#FFFFFF", borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 24px 60px rgba(0,0,0,0.3)" }}>
        <div style={{ display: "flex", alignItems: "center", padding: "18px 22px", borderBottom: `1px solid ${COR_CRM.borda}`, flexShrink: 0 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 19, fontWeight: 700 }}>André Castro <span style={{ fontSize: 12, fontWeight: 600, padding: "2px 9px", borderRadius: 999, background: "#F3E8FF", color: "#7C3AED" }}>Recorrente</span></div>
            <div style={{ fontSize: 13, color: COR_CRM.suave }}>Cód. 90001021 · Origem: erp_trinks</div>
          </div>
          <BotaoCrm icone="subir">PDF</BotaoCrm>
          <div style={{ width: 10 }} />
          <BotaoCrm icone="chat" estilo={{ background: "#101828", color: "#FFFFFF", border: "none" }}>Chat</BotaoCrm>
          <div style={{ width: 16 }} />
          <Icone nome="xis" tam={20} cor="#344054" />
        </div>
        <div style={{ flex: 1, overflow: "hidden", padding: "0 22px" }}>
          <div style={{ transform: `translateY(${-rolagem}px)`, paddingTop: 16, paddingBottom: 30 }}>
            <div style={{ display: "flex", gap: 18, fontSize: 14, color: "#344054", marginBottom: 16 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icone nome="telefone" tam={14} /> +5581900001021</span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icone nome="email" tam={14} /> andre.castro@email.com</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                ["orcamentos", "16", "Atendimentos", "#101828"],
                ["estrela", "R$ 1.420,00", "Total Gasto", "#059669"],
                ["orcamentos", "R$ 88,75", "Ticket Médio", "#0284C7"],
                ["sobe", "R$ 1.420,00", "Últimos 12 meses", "#6D28D9"],
                ["calendario", "05/06/2026", "Primeiro Atendimento", "#101828"],
              ].map(([i, v, r, c]) => (
                <div key={r} style={{ border: `1px solid ${COR_CRM.borda}`, borderRadius: 10, padding: "10px 14px", height: 76, boxSizing: "border-box" }}>
                  <Icone nome={i} tam={15} cor={c} />
                  <div style={{ fontSize: 17, fontWeight: 700, color: c }}>{v}</div>
                  <div style={{ fontSize: 12.5, color: COR_CRM.suave }}>{r}</div>
                </div>
              ))}
            </div>
            <Secao icone="girar" titulo="Ritmo de retorno" acesa={acesa === "ritmo"}>
              <div style={{ border: `1px solid ${COR_CRM.borda}`, borderRadius: 10, padding: "12px 14px", background: "#FFFFFF" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 17, fontWeight: 700 }}>Volta a cada ~12 dias</span>
                  <span style={{ fontSize: 12, fontWeight: 600, padding: "2px 9px", borderRadius: 999, background: "#D1FAE5", color: "#047857" }}>No ritmo</span>
                  <span style={{ fontSize: 13, color: COR_CRM.suave }}>média de 12 dias · 16 atendimentos</span>
                </div>
                <div style={{ fontSize: 14.5, marginTop: 6 }}>Último atendimento: <b>há 5 dias</b> <span style={{ color: COR_CRM.suave }}>(28/11/2026)</span> &nbsp;&nbsp; Próxima prevista: <b>10/12/2026</b></div>
                <div style={{ fontSize: 12.5, color: COR_CRM.suave, marginTop: 6 }}>Intervalos mais recentes: 12 · 12 · 12 · 13 · 11 · 12 dias (do mais novo para o mais antigo)</div>
              </div>
            </Secao>
            <Secao icone="calendario" titulo="Linha do tempo (3)" nota="a vida do cliente na empresa" acesa={acesa === "linha"}>
              {[
                ["#98A2B3", "pessoaMais", "Entrou na base", "05/06/26", ""],
                ["#22C55E", "orcamentos", "Primeiro atendimento", "05/06/26", ""],
                ["#8B5CF6", "sobe", "Classificado como", "02/10/26", "(antes: Ativo)"],
              ].map(([cor, i, t, d, a], k) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, height: 30, fontSize: 14.5 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 5, background: cor }} />
                  <Icone nome={i} tam={14} cor="#475467" />
                  <span style={{ fontWeight: 600 }}>{t}</span>
                  {k === 2 ? <span style={{ fontSize: 12, fontWeight: 600, padding: "1px 8px", borderRadius: 999, background: "#F3E8FF", color: "#7C3AED" }}>Recorrente</span> : null}
                  <span style={{ fontSize: 12.5, color: COR_CRM.suave }}>{d} {a}</span>
                </div>
              ))}
            </Secao>
            <Secao icone="orcamentos" titulo="Atendimentos (16)" nota="clique numa linha para ver o atendimento" acesa={acesa === "atend"}>
              <div style={{ border: `1px solid ${COR_CRM.borda}`, borderRadius: 10, overflow: "hidden", background: "#FFFFFF" }}>
                <div style={{ ...linhaT, gridTemplateColumns: gradeA, fontWeight: 600, fontSize: 13, color: "#475467", borderTop: "none" }}><span>Atendimento</span><span>Data</span><span>Unidade</span><span>Profissional</span><Celula d>Valor</Celula><span>Pago</span></div>
                {ATENDIMENTOS.map(([n, d, v]) => (
                  <div key={n} style={{ ...linhaT, gridTemplateColumns: gradeA }}>
                    <span style={{ color: "#475467" }}>{n}</span><span>{d}</span><span style={{ color: "#475467" }}>Conselheiro Aguiar</span><span style={{ color: "#475467" }}>Rafael Souza</span><Celula d mono>{v}</Celula><span style={{ fontSize: 12, fontWeight: 600, color: "#16A34A" }}>Sim</span>
                  </div>
                ))}
              </div>
            </Secao>
            <Secao icone="pacote" titulo="Serviços realizados" nota="toque no serviço para ver o nome completo e os atendimentos" acesa={acesa === "serv"}>
              <div style={{ border: `1px solid ${COR_CRM.borda}`, borderRadius: 10, overflow: "hidden", background: "#FFFFFF" }}>
                <div style={{ ...linhaT, gridTemplateColumns: gradeS, fontWeight: 600, fontSize: 13, color: "#475467", borderTop: "none" }}><span>Serviço</span><span>Categoria</span><span>Últ. vez</span><span>Qtd</span><Celula d>Valor Total</Celula></div>
                {SERVICOS_CLIENTE.map(([n, c, d, q, v]) => (
                  <div key={n} style={{ ...linhaT, gridTemplateColumns: gradeS }}>
                    <span style={{ fontWeight: 600 }}>› {n}</span><span style={{ color: "#475467" }}>{c}</span><span>{d}</span><span>{q}</span><Celula d mono>{v}</Celula>
                  </div>
                ))}
              </div>
            </Secao>
          </div>
        </div>
      </div>
    </div>
  );
};

// ícone de informação de cada card de classificação (tela do CRM), para o cursor
export const INFO_CARTAO = (i: number): [number, number] => [241 + i * ((1321 - 60) / 7 + 10) + (1321 - 60) / 7 - 14, 93];
