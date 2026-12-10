import type React from "react";
import { AbasCrm, ALTURA_CRM, Avatar, BotaoCrm, Cabecalho, CartaoCrm, COR_CRM, FONTE_CRM, Icone, LARGURA_CRM, ModalCrm, SeletorCrm, SeloCrm, TelaCrm } from "../crm/Kit";

// Telas do módulo de Prospecção do Simplí CRM, recriadas a partir das capturas de 04/12/2026
// (simpli-crm/referencia/prospeccao). Dados fictícios da Loja Modelo; nada das capturas aparece.

export const SITE = "lojamodelo.com.br";
export const CHAVE = "pr_7c1e4a90b2d64f3a9e8d51c0a6f2b7e4";
const SCRIPT = `<script async src="https://crm.simpli.ia.br/embed/prosp.js?site=${CHAVE}" data-site="${CHAVE}"></script>`;
const VERDE_BOTAO = "#16A34A";
const AMARELO = { fundo: "#FFFBEB", borda: "#FCD34D", texto: "#92400E" };

const realce = (on?: boolean): React.CSSProperties => (on ? { boxShadow: "0 0 0 3px #10B981, 0 0 24px rgba(16,185,129,0.35)", borderRadius: 9 } : {});

// ---------- cabeçalho e abas do módulo
const ABAS = [["Métricas", "dashboard"], ["SDR", "robo"], ["Popups", "modelo"], ["Formulários", "documento"], ["Sites", "globo"]] as const;
export const TelaProsp: React.FC<{ aba: string; sobre?: React.ReactNode; realceAba?: string; realceMenu?: boolean; children?: React.ReactNode }> = ({ aba, sobre, realceAba, realceMenu, children }) => (
  <TelaCrm ativo="prospeccao" sobre={<>{realceMenu ? <div style={{ position: "absolute", left: 6, top: 446, width: 196, height: 42, borderRadius: 9, boxShadow: "0 0 0 3px #3CE01E, 0 0 26px rgba(60,224,30,0.5)" }} /> : null}{sobre}</>}>
    <div style={{ padding: "0 8px" }}>
      <Cabecalho titulo="Prospecção" descricao="Captura de leads em sites externos: instale um script, ative popups e receba os leads no Kanban" />
      <div style={{ position: "relative" }}>
        <AbasCrm abas={ABAS} ativa={aba} />
        {realceAba ? <div style={{ position: "absolute", top: 3, height: 44, left: `calc(${ABAS.findIndex(([n]) => n === realceAba) * 20}% + 3px)`, width: "calc(20% - 6px)", borderRadius: 9, boxShadow: "0 0 0 3px #3CE01E" }} /> : null}
      </div>
      {children}
    </div>
  </TelaCrm>
);

// lista aberta de um seletor, com a opção marcada em verde
const ListaAberta: React.FC<{ opcoes: readonly string[]; marcada: number; largura?: number }> = ({ opcoes, marcada, largura }) => (
  <div style={{ position: "absolute", top: 42, left: 0, width: largura ?? "100%", background: "#FFFFFF", borderRadius: 9, border: `1px solid ${COR_CRM.borda}`, boxShadow: "0 14px 34px rgba(16,24,40,0.2)", padding: "5px 0", zIndex: 30 }}>
    {opcoes.map((o, i) => (
      <div key={o} style={{ padding: "8px 13px", fontSize: 14.5, whiteSpace: "nowrap", background: i === marcada ? "#ECFDF5" : "transparent", color: i === marcada ? "#047857" : COR_CRM.texto, fontWeight: i === marcada ? 600 : 400 }}>{o}</div>
    ))}
  </div>
);

const Rotulo: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 5 }}>{children}</div>;
const Caixa: React.FC<{ valor?: string; vazio?: string; altura?: number; mono?: boolean; estilo?: React.CSSProperties }> = ({ valor, vazio, altura = 40, mono, estilo }) => (
  <div style={{ minHeight: altura, display: "flex", alignItems: altura > 44 ? "flex-start" : "center", padding: altura > 44 ? "9px 12px" : "0 12px", border: `1px solid ${COR_CRM.borda}`, borderRadius: 7, fontSize: 14.5, lineHeight: 1.4, color: valor ? COR_CRM.texto : COR_CRM.apagado, background: "#FFFFFF", boxSizing: "border-box", fontFamily: mono ? "monospace" : undefined, ...estilo }}>{valor || vazio}</div>
);
const Seletor: React.FC<{ valor: string; lista?: readonly string[]; marcada?: number; estilo?: React.CSSProperties }> = ({ valor, lista, marcada = 0, estilo }) => (
  <div style={{ position: "relative", ...estilo }}>
    <SeletorCrm texto={valor} estilo={{ width: "100%", height: 40 }} />
    {lista ? <ListaAberta opcoes={lista} marcada={marcada} /> : null}
  </div>
);
const Marca: React.FC<{ on: boolean; tam?: number }> = ({ on, tam = 16 }) => (
  <span style={{ width: tam, height: tam, borderRadius: 4, background: on ? VERDE_BOTAO : "#FFFFFF", border: on ? "none" : "1.5px solid #D0D5DD", color: "#FFFFFF", fontSize: tam * 0.72, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{on ? "✓" : ""}</span>
);
const Bloco: React.FC<{ titulo: string; altura: number; on?: boolean; children: React.ReactNode }> = ({ titulo, altura, on, children }) => (
  <div style={{ position: "relative", height: altura, boxSizing: "border-box", border: `1px solid ${COR_CRM.borda}`, borderRadius: 10, padding: "26px 14px 12px", marginBottom: 16, ...realce(on) }}>
    <div style={{ position: "absolute", top: -9, left: 14, background: "#FFFFFF", padding: "0 5px", fontSize: 12.5, fontWeight: 700, letterSpacing: 0.6, color: "#475467" }}>{titulo}</div>
    {children}
  </div>
);

// ---------- foto fictícia do popup: um banheiro desenhado
export const FotoBanheiro: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ width: w, height: h, position: "relative", overflow: "hidden", background: "repeating-linear-gradient(0deg, #E7E1D7 0 38px, #D9D1C4 38px 40px), #E7E1D7", flexShrink: 0 }}>
    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(90deg, transparent 0 58px, rgba(150,140,125,0.35) 58px 60px)" }} />
    <div style={{ position: "absolute", left: "26%", top: "10%", width: "48%", height: "36%", borderRadius: 999, background: "linear-gradient(140deg, #F4F8FA 0%, #C9D8E0 60%, #E9F0F3 100%)", border: "4px solid #B08A5A" }} />
    <div style={{ position: "absolute", left: "12%", right: "12%", top: "56%", height: "8%", background: "#F7F4EF", borderRadius: 6, boxShadow: "0 4px 0 #D9D1C4" }} />
    <div style={{ position: "absolute", left: "38%", width: "24%", top: "50%", height: "8%", background: "#FFFFFF", borderRadius: "50% 50% 40% 40%", boxShadow: "inset 0 -4px 0 #E6E2DC" }} />
    <div style={{ position: "absolute", left: "48.5%", top: "44%", width: "3%", height: "8%", background: "#9CA3AF", borderRadius: 3 }} />
    <div style={{ position: "absolute", left: "12%", right: "12%", top: "64%", bottom: 0, background: "linear-gradient(180deg, #A47148 0%, #8A5B36 100%)" }}>
      <div style={{ position: "absolute", left: "49.5%", top: "8%", bottom: "8%", width: 2, background: "rgba(0,0,0,0.25)" }} />
    </div>
    <div style={{ position: "absolute", right: "4%", top: "30%", width: "12%", height: "30%", borderRadius: "50% 50% 10% 10%", background: "radial-gradient(circle at 50% 30%, #6B9B5E 0%, #3F6B3A 70%)" }} />
  </div>
);

// ---------- o popup da Loja Modelo (prévia, site no computador e no celular)
export type Popup = { tpl?: number; titulo?: string; texto?: string; botao?: string; foto?: boolean; nome?: string; whats?: string; aperta?: number };
export const POPUP: Required<Omit<Popup, "nome" | "whats" | "aperta">> = {
  tpl: 0,
  titulo: "Vai reformar o banheiro? Receba seu orçamento em 24 horas",
  texto: "Deixe seu contato e um especialista da Loja Modelo monta o orçamento com você.",
  botao: "Quero meu orçamento",
  foto: true,
};
const CamposPopup: React.FC<{ nome?: string; whats?: string; fonte: number }> = ({ nome = "", whats = "", fonte }) => (
  <>
    {[["Nome *", nome, ""], ["WhatsApp *", whats, "(00) 00000-0000"], ["E-mail", "", ""]].map(([r, v, ph]) => (
      <div key={r} style={{ marginBottom: fonte * 0.6 }}>
        <div style={{ fontSize: fonte * 0.86, fontWeight: 600, marginBottom: 3 }}>{r}</div>
        <div style={{ height: fonte * 2.5, border: "1px solid #D0D5DD", borderRadius: 7, display: "flex", alignItems: "center", padding: "0 10px", fontSize: fonte, color: v ? "#101828" : "#98A2B3" }}>{v || ph}</div>
      </div>
    ))}
  </>
);
export const CaixaPopup: React.FC<{ p: Popup; largura: number; celular?: boolean; fonte?: number }> = ({ p, largura, celular, fonte = 15 }) => {
  const tpl = p.tpl ?? 0;
  const titulo = p.titulo || "Fale com a gente";
  const botao = p.botao || "Enviar";
  const comFoto = tpl === 0 && (p.foto ?? false);
  const Botao = (
    <div style={{ height: fonte * 2.8, borderRadius: 8, background: VERDE_BOTAO, color: "#FFFFFF", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", fontSize: fonte, marginTop: fonte * 0.5, transform: `scale(${1 - 0.05 * (p.aperta ?? 0)})`, filter: `brightness(${1 - 0.15 * (p.aperta ?? 0)})` }}>{botao}</div>
  );
  if (tpl === 2)
    return (
      <div style={{ width: largura, background: "#0F172A", color: "#FFFFFF", borderRadius: 10, padding: `${fonte * 0.8}px ${fonte}px`, display: "flex", alignItems: "center", gap: fonte, boxSizing: "border-box", fontFamily: FONTE_CRM }}>
        <div style={{ flex: 1, fontSize: fonte, fontWeight: 600, lineHeight: 1.25 }}>{titulo}</div>
        <div style={{ height: fonte * 2.4, padding: `0 ${fonte}px`, borderRadius: 7, background: VERDE_BOTAO, display: "flex", alignItems: "center", fontSize: fonte * 0.9, fontWeight: 600, whiteSpace: "nowrap" }}>{botao}</div>
      </div>
    );
  const corpo = (
    <div style={{ flex: 1, padding: `${fonte * 1.3}px ${fonte * 1.4}px`, position: "relative" }}>
      <div style={{ position: "absolute", right: fonte * 0.8, top: fonte * 0.8 }}><Icone nome="xis" tam={fonte} cor="#475467" /></div>
      <div style={{ fontSize: fonte * 1.45, fontWeight: 800, lineHeight: 1.18, paddingRight: fonte * 1.2 }}>{titulo}</div>
      {p.texto ? <div style={{ fontSize: fonte * 0.95, color: "#344054", margin: `${fonte * 0.5}px 0 ${fonte * 0.8}px`, lineHeight: 1.35 }}>{p.texto}</div> : <div style={{ height: fonte * 0.8 }} />}
      <CamposPopup nome={p.nome} whats={p.whats} fonte={fonte} />
      {Botao}
    </div>
  );
  return (
    <div style={{ width: largura, background: "#FFFFFF", borderRadius: 14, display: "flex", flexDirection: celular ? "column" : "row", overflow: "hidden", boxShadow: "0 24px 60px rgba(16,24,40,0.28)", fontFamily: FONTE_CRM, color: "#101828" }}>
      {comFoto ? <FotoBanheiro w={celular ? largura : largura * 0.4} h={celular ? largura * 0.42 : largura * 0.62} /> : null}
      {corpo}
    </div>
  );
};

// ---------- editor de popup (e de formulário): formulário à esquerda, prévia ao vivo à direita
export type Editor = Popup & {
  nomeInterno?: string;
  sucesso?: string;
  cores?: boolean;
  focal?: number;
  acao?: number;
  msg?: string;
  campos?: number;
  obrig?: readonly [boolean, boolean, boolean];
  gatilho?: number;
  paginasModo?: number;
  paginas?: string;
  excluir?: string;
  freq?: number;
  funil?: string;
  etapa?: string;
  tag?: string;
  ativo?: boolean;
  lista?: "tpl" | "acao" | "gatilho" | "paginas" | "freq";
  marcada?: number;
  realce?: string;
  codigo?: boolean;
};
export const TEMPLATES = ["Imagem + formulário", "Texto + formulário", "Barra inferior"] as const;
export const ACOES = ["Capturar formulário (lead no Kanban)", "Capturar formulário e abrir o WhatsApp", "Entrar em grupo de WhatsApp (link do projeto)"] as const;
export const GATILHOS = ["Quando chega — após alguns segundos", "Ao rolar 50% da página", "Quando vai sair do site (exit-intent)"] as const;
export const PAGINAS = ["Todas", "Só a home", "URL contém…", "Home + páginas específicas"] as const;
export const FREQUENCIAS = ["Uma vez por visitante", "Uma vez por sessão", "A cada N dias"] as const;

// alturas fixas dos blocos, para a câmera saber onde cada um está
const ALTURAS_POPUP = [["topo", 150], ["conteudo", 430], ["acao", 370], ["campos", 262], ["regras", 470], ["destino", 300]] as const;
const ALTURAS_FORM = [["topo", 150], ["codigo", 120], ["conteudo", 430], ["campos", 262], ["destino", 300]] as const;
export const posicaoBloco = (bloco: string, form = false): number => {
  let y = 0;
  for (const [b, h] of form ? ALTURAS_FORM : ALTURAS_POPUP) {
    if (b === bloco) return y;
    y += h + 16;
  }
  return y;
};
// topo da coluna do formulário dentro da tela (CRM), para converter em coordenadas de câmera
export const EDITOR = { x: 230, y: 30 + 66 + 20, largura: 1136, esquerda: 640, direita: 440 };

const Campos: React.FC<{ e: Editor }> = ({ e }) => {
  const n = e.campos ?? 3;
  const obrig = e.obrig ?? [true, true, false];
  const linhas = [["Nome", "Nome"], ["WhatsApp", "WhatsApp / Telefone"], ["E-mail", "E-mail"]].slice(0, n);
  return (
    <>
      {linhas.map(([r, t], i) => (
        <div key={r} style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 9, ...realce(e.realce === `campo${i}`) }}>
          <Caixa valor={r} estilo={{ width: 130 }} />
          <SeletorCrm texto={t} estilo={{ flex: 1, height: 40 }} />
          <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, color: COR_CRM.suave }}><Marca on={obrig[i]} />obrig.</span>
          <Icone nome="lixeira" tam={15} cor="#DC2626" />
        </div>
      ))}
      <BotaoCrm icone="mais" estilo={{ height: 36, fontSize: 14 }}>Adicionar campo</BotaoCrm>
    </>
  );
};

const Destino: React.FC<{ e: Editor }> = ({ e }) => (
  <>
    <div style={{ display: "flex", gap: 12, marginBottom: 10 }}>
      <div style={{ flex: 1, ...realce(e.realce === "funil") }}><Rotulo>Funil</Rotulo><Seletor valor={e.funil || "— sem funil (só contato)"} /></div>
      <div style={{ flex: 1, ...realce(e.realce === "etapa") }}><Rotulo>Etapa</Rotulo><Seletor valor={e.etapa || "Primeira etapa"} /></div>
    </div>
    <div style={{ ...realce(e.realce === "tag") }}>
      <Rotulo>Tag do lead</Rotulo>
      <Seletor valor={e.tag || "Padrão do site (Site: {nome})"} />
    </div>
    <div style={{ display: "flex", gap: 9, marginTop: 10 }}>
      <Caixa vazio="Criar nova tag..." estilo={{ flex: 1 }} />
      <BotaoCrm icone="mais" estilo={{ color: COR_CRM.apagado }}>Criar</BotaoCrm>
    </div>
    <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
      <div style={{ padding: "7px 16px", borderRadius: 7, border: "1px solid #10B981", background: "#ECFDF5", color: "#047857", fontSize: 14 }}>Todos</div>
      <div style={{ padding: "7px 16px", borderRadius: 7, border: `1px solid ${COR_CRM.borda}`, fontSize: 14 }}>Só eu</div>
    </div>
  </>
);

export const EditorPopup: React.FC<{ e: Editor; rolagem?: number; form?: boolean; novo?: boolean }> = ({ e, rolagem = 0, form, novo }) => {
  const altura = (b: string) => (form ? ALTURAS_FORM : ALTURAS_POPUP).find(([n]) => n === b)?.[1] ?? 0;
  const titulo = form ? (novo ? "Novo formulário" : "Editar formulário") : novo ? "Novo popup" : "Editar popup";
  const previa: Popup = { tpl: e.tpl, titulo: e.titulo, texto: e.texto, botao: e.botao, foto: e.foto };
  const lista = (c: Editor["lista"]) => (e.lista === c ? { lista: { tpl: TEMPLATES, acao: ACOES, gatilho: GATILHOS, paginas: PAGINAS, freq: FREQUENCIAS }[c as string], marcada: e.marcada ?? 0 } : {});
  return (
    <ModalCrm largura={EDITOR.largura} topo={30} titulo={titulo}>
      <div style={{ display: "flex", height: ALTURA_CRM - 30 - 30 - 66, overflow: "hidden" }}>
        <div style={{ width: EDITOR.esquerda, padding: "20px 0 0 24px", boxSizing: "border-box", overflow: "hidden", flexShrink: 0 }}>
          <div style={{ transform: `translateY(${-rolagem}px)` }}>
            <div style={{ height: altura("topo"), marginBottom: 16 }}>
              <div style={{ ...realce(e.realce === "nome") }}><Rotulo>Nome interno</Rotulo><Caixa valor={e.nomeInterno} vazio="Ex.: Oferta home" /></div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 20, marginTop: 10 }}>
                <div style={{ width: 250, ...realce(e.realce === "tpl") }}><Rotulo>Template</Rotulo><Seletor valor={TEMPLATES[e.tpl ?? 0]} {...lista("tpl")} /></div>
                <span style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 15, height: 40, padding: "0 8px", ...realce(e.realce === "ativo") }}><Marca on={e.ativo ?? true} />Ativo</span>
              </div>
            </div>
            {form ? (
              <div style={{ height: altura("codigo"), marginBottom: 16, ...realce(e.realce === "codigo") }}>
                {e.codigo ? (
                  <div style={{ background: "#0B1220", borderRadius: 10, padding: "13px 16px", color: "#5EEAD4", fontFamily: "monospace", fontSize: 14, lineHeight: 1.5, position: "relative" }}>
                    <div style={{ color: "#94A3B8", fontFamily: FONTE_CRM, fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>Código do formulário</div>
                    {'<div data-prosp-form="f_orcamento_reforma"></div>'}
                    <div style={{ position: "absolute", right: 14, top: 14 }}><Icone nome="copiar" tam={17} cor="#CBD5E1" /></div>
                  </div>
                ) : (
                  <div style={{ background: "#F6F8F7", border: `1px solid ${COR_CRM.borda}`, borderRadius: 8, padding: "12px 14px", fontSize: 13.5, color: "#475467" }}>Salve o formulário para gerar o código de incorporação (&lt;div data-prosp-form=…&gt;).</div>
                )}
              </div>
            ) : null}
            <Bloco titulo="CONTEÚDO" altura={altura("conteudo")} on={e.realce === "conteudo"}>
              <div style={{ ...realce(e.realce === "titulo") }}><Rotulo>Título</Rotulo><Caixa valor={e.titulo} /></div>
              <div style={{ marginTop: 9, ...realce(e.realce === "texto") }}><Rotulo>Texto</Rotulo><Caixa valor={e.texto} altura={64} /></div>
              <div style={{ marginTop: 9, ...realce(e.realce === "imagem") }}>
                <Rotulo>Imagem</Rotulo>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {e.foto ? <div style={{ borderRadius: 7, overflow: "hidden" }}><FotoBanheiro w={70} h={62} /></div> : <div style={{ width: 70, height: 62, border: "1.5px dashed #D0D5DD", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}><Icone nome="imagem" tam={20} cor={COR_CRM.suave} /></div>}
                  <BotaoCrm>{e.foto ? "Trocar imagem" : "Anexar imagem"}</BotaoCrm>
                  <span style={{ fontSize: 12.5, color: COR_CRM.suave, lineHeight: 1.3 }}>PNG, JPG ou WEBP.<br />Comprimimos automaticamente (~1 MB, máx 1280px).</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 9 }}>
                <div style={{ flex: 1, ...realce(e.realce === "botao") }}><Rotulo>Texto do botão</Rotulo><Caixa valor={e.botao || "Enviar"} /></div>
                <div style={{ flex: 1, ...realce(e.realce === "sucesso") }}><Rotulo>Mensagem de sucesso</Rotulo><Caixa valor={e.sucesso} vazio="Recebemos seus dados!" /></div>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 9, ...realce(e.realce === "cores") }}>
                {[["Fundo", "#FFFFFF"], ["Texto", "#101828"], ["Botão", VERDE_BOTAO], ["Botão txt", "#FFFFFF"]].map(([r, c]) => (
                  <div key={r} style={{ flex: 1 }}><div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 3 }}>{r}</div><div style={{ height: 30, borderRadius: 5, border: "1px solid #D0D5DD", background: c }} /></div>
                ))}
              </div>
            </Bloco>
            {form ? null : (
              <Bloco titulo="AÇÃO DO BOTÃO" altura={altura("acao")} on={e.realce === "acao"}>
                <div style={{ ...realce(e.realce === "acaoSel") }}><Rotulo>O que o botão faz</Rotulo><Seletor valor={ACOES[e.acao ?? 0]} {...lista("acao")} /></div>
                {(e.acao ?? 0) === 1 ? (
                  <>
                    <div style={{ marginTop: 9 }}><Rotulo>Para qual WhatsApp</Rotulo><Seletor valor="Loja Modelo · (81) 3000-1000" /></div>
                    <div style={{ marginTop: 9, ...realce(e.realce === "msg") }}><Rotulo>Mensagem já digitada na conversa (opcional)</Rotulo><Caixa valor={e.msg} altura={64} /></div>
                    <div style={{ fontSize: 12.5, color: COR_CRM.suave, marginTop: 6, lineHeight: 1.35 }}>Use <b>{"{nome}"}</b>, <b>{"{email}"}</b>, <b>{"{telefone}"}</b> e <b>{"{empresa}"}</b>, trocados pelo que a pessoa preencheu. O lead cai no funil antes de abrir a conversa.</div>
                  </>
                ) : null}
              </Bloco>
            )}
            <Bloco titulo="CAMPOS DO FORMULÁRIO" altura={altura("campos")} on={e.realce === "campos"}>
              <Campos e={e} />
            </Bloco>
            {form ? null : (
              <Bloco titulo="REGRAS DE EXIBIÇÃO" altura={altura("regras")} on={e.realce === "regras"}>
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ flex: 1.6, ...realce(e.realce === "gatilho") }}><Rotulo>Gatilho</Rotulo><Seletor valor={GATILHOS[e.gatilho ?? 0]} {...lista("gatilho")} /></div>
                  <div style={{ flex: 1 }}><Rotulo>{(e.gatilho ?? 0) === 0 ? "Segundos" : " "}</Rotulo>{(e.gatilho ?? 0) === 0 ? <Caixa valor="3" /> : null}</div>
                </div>
                <div style={{ width: 300, marginTop: 9, ...realce(e.realce === "paginasModo") }}><Rotulo>Em quais páginas</Rotulo><Seletor valor={PAGINAS[e.paginasModo ?? 0]} {...lista("paginas")} /></div>
                <div style={{ marginTop: 9, ...realce(e.realce === "paginas") }}><Rotulo>Páginas (um padrão por linha ou separados por vírgula)</Rotulo><Caixa valor={e.paginas} vazio="/conteudo, /promo/*" altura={52} mono /></div>
                <div style={{ marginTop: 9, ...realce(e.realce === "excluir") }}><Rotulo>Não exibir em (opcional)</Rotulo><Caixa valor={e.excluir} vazio="/conteudo/obrigado, /checkout/*" altura={52} mono /></div>
                <div style={{ width: 300, marginTop: 9, ...realce(e.realce === "freq") }}><Rotulo>Frequência</Rotulo><Seletor valor={FREQUENCIAS[e.freq ?? 0]} {...lista("freq")} /></div>
              </Bloco>
            )}
            <Bloco titulo="DESTINO DO LEAD" altura={altura("destino")} on={e.realce === "destino"}>
              <Destino e={e} />
            </Bloco>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, paddingBottom: 20, ...realce(e.realce === "salvar") }}>
              <BotaoCrm>Cancelar</BotaoCrm>
              <BotaoCrm primario>Salvar</BotaoCrm>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, padding: "20px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, ...realce(e.realce === "previa"), borderRadius: 0 }}>
          {e.focal ? (
            <div style={{ width: "100%", opacity: e.focal }}>
              <div style={{ fontSize: 12.5, color: "#475467", marginBottom: 5 }}>Ponto focal — arraste para escolher a parte da foto que aparece</div>
              <div style={{ position: "relative", borderRadius: 8, overflow: "hidden" }}>
                <FotoBanheiro w={440} h={180} />
                <div style={{ position: "absolute", left: 205, top: 52, width: 30, height: 30, borderRadius: 15, border: "3px solid #FFFFFF", boxShadow: "0 0 0 2px #10B981" }} />
              </div>
            </div>
          ) : null}
          <div style={{ fontSize: 12, letterSpacing: 1, color: COR_CRM.suave }}>DESKTOP</div>
          <CaixaPopup p={previa} largura={440} fonte={10.5} />
          <div style={{ fontSize: 12, letterSpacing: 1, color: COR_CRM.suave, marginTop: 6 }}>MOBILE</div>
          <div style={{ ...realce(e.realce === "mobile"), borderRadius: 14 }}>
            <CaixaPopup p={previa} largura={210} celular fonte={8.5} />
          </div>
        </div>
      </div>
    </ModalCrm>
  );
};

// ---------- aba Sites
type Site = { nome: string; chave: string; dominios: string; pausado?: boolean };
export const SITES: Site[] = [
  { nome: "Loja Modelo", chave: CHAVE, dominios: "lojamodelo.com.br, loja.lojamodelo.com.br" },
  { nome: "Blog da Loja Modelo", chave: "pr_2b9f0d3e6a1c47e8b5f4c2d7e9a0b318", dominios: "blog.lojamodelo.com.br" },
];
export const TelaSites: React.FC<{ sites?: Site[]; realce?: string; sobre?: React.ReactNode; realceAba?: string }> = ({ sites = SITES.slice(0, 1), realce: r, sobre, realceAba }) => (
  <TelaProsp aba="Sites" sobre={sobre} realceAba={realceAba}>
    <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
      <span style={{ flex: 1, fontSize: 14.5, color: COR_CRM.suave }}>Cada site tem uma chave própria e a lista de domínios onde o widget pode rodar.</span>
      <div style={{ ...realce(r === "novo") }}><BotaoCrm icone="mais" primario>Novo site</BotaoCrm></div>
    </div>
    <CartaoCrm>
      {sites.map((s, i) => (
        <div key={s.nome} style={{ display: "flex", alignItems: "center", padding: "16px 20px", borderTop: i ? `1px solid ${COR_CRM.borda}` : "none" }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <span style={{ fontSize: 17, fontWeight: 600 }}>{s.nome}</span>
              {s.pausado ? <SeloCrm fundo="#FEF3C7" cor="#92400E">Pausado</SeloCrm> : <SeloCrm fundo={COR_CRM.verdeClaro} cor="#047857">Ativo</SeloCrm>}
            </div>
            <div style={{ fontFamily: "monospace", fontSize: 13.5, color: COR_CRM.suave, marginTop: 3, ...realce(r === `chave${i}`), display: "inline-block" }}>{s.chave}</div>
            <div style={{ fontSize: 14, color: COR_CRM.suave }}>{s.dominios}</div>
          </div>
          {i === 0 ? (
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={realce(r === "instalar")}><BotaoCrm icone="anexo">Instalar</BotaoCrm></div>
              <span style={{ fontSize: 15, padding: "6px 4px", ...realce(r === "pausar") }}>{s.pausado ? "Ativar" : "Pausar"}</span>
              <span style={{ padding: 6, ...realce(r === "editar") }}><Icone nome="lapis" tam={17} /></span>
              <span style={{ padding: 6, ...realce(r === "excluir") }}><Icone nome="lixeira" tam={17} cor="#DC2626" /></span>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <BotaoCrm icone="anexo">Instalar</BotaoCrm>
              <span style={{ fontSize: 15, padding: "6px 4px" }}>Pausar</span>
              <span style={{ padding: 6 }}><Icone nome="lapis" tam={17} /></span>
              <span style={{ padding: 6 }}><Icone nome="lixeira" tam={17} cor="#DC2626" /></span>
            </div>
          )}
        </div>
      ))}
    </CartaoCrm>
  </TelaProsp>
);

export const ModalNovoSite: React.FC<{ nome: string; dominios: string; realce?: string }> = ({ nome, dominios, realce: r }) => (
  <ModalCrm largura={520} topo={190} titulo="Novo site">
    <div style={{ padding: "18px 24px 22px" }}>
      <div style={realce(r === "nome")}><Rotulo>Nome</Rotulo><Caixa valor={nome} vazio="Ex.: Site institucional" /></div>
      <div style={{ marginTop: 12, ...realce(r === "dominios") }}><Rotulo>Domínios permitidos</Rotulo><Caixa valor={dominios} vazio="minhaempresa.com.br, loja.minhaempresa.com.br" altura={86} /></div>
      <div style={{ fontSize: 13, color: COR_CRM.suave, marginTop: 7, ...realce(r === "aviso"), padding: r === "aviso" ? "4px 6px" : 0 }}>Separe por vírgula. Vazio = aceita qualquer origem (não recomendado).</div>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 16 }}>
        <BotaoCrm>Cancelar</BotaoCrm>
        <div style={realce(r === "salvar")}><BotaoCrm primario>Salvar</BotaoCrm></div>
      </div>
    </div>
  </ModalCrm>
);

export const ModalInstalar: React.FC<{ gtm?: boolean; passo?: number; realce?: string }> = ({ gtm, passo = -1, realce: r }) => (
  <ModalCrm largura={680} topo={gtm ? 70 : 110}>
    <div style={{ display: "flex", alignItems: "flex-start", padding: "22px 26px 14px", borderBottom: `1px solid ${COR_CRM.borda}` }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 21, fontWeight: 700 }}>Instalar no site</div>
        <div style={{ fontSize: 14.5, color: COR_CRM.suave }}>Loja Modelo</div>
      </div>
      <Icone nome="xis" tam={18} cor={COR_CRM.suave} />
    </div>
    <div style={{ padding: "18px 26px 22px" }}>
      <div style={{ display: "flex", background: "#F2F4F7", borderRadius: 9, padding: 4, marginBottom: 14 }}>
        {[["No HTML do site", "linhas"], ["Google Tag Manager", "etiqueta"]].map(([t, i], k) => (
          <div key={t} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, height: 40, borderRadius: 7, fontSize: 15.5, background: (gtm ? k === 1 : k === 0) ? "#FFFFFF" : "transparent", color: (gtm ? k === 1 : k === 0) ? COR_CRM.texto : COR_CRM.suave, boxShadow: (gtm ? k === 1 : k === 0) ? "0 1px 3px rgba(16,24,40,0.12)" : "none", ...realce(r === (k ? "aba-gtm" : "aba-html")) }}>
            <Icone nome={i} tam={15} />{t}
          </div>
        ))}
      </div>
      <div style={{ position: "relative", background: "#0B1220", borderRadius: 9, padding: "14px 50px 14px 16px", color: "#5EEAD4", fontFamily: "monospace", fontSize: 13.5, lineHeight: 1.5, wordBreak: "break-all", ...realce(r === "codigo") }}>
        {SCRIPT}
        <div style={{ position: "absolute", right: 14, top: 14, padding: 3, borderRadius: 5, ...realce(r === "copiar") }}><Icone nome="copiar" tam={17} cor="#CBD5E1" /></div>
      </div>
      {gtm ? (
        <div style={{ margin: "14px 0", fontSize: 15, lineHeight: 1.5 }}>
          {[
            <>No GTM: <b>Tags → Nova → HTML personalizado</b>.</>,
            <>Cole o código acima no campo HTML.</>,
            <>Acionador: <b>All Pages</b> (Exibição de página).</>,
            <>Salvar e depois <b>Enviar → Publicar</b> o contêiner (sem publicar não vale no site).</>,
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 8, padding: "3px 8px", borderRadius: 7, background: passo === i ? "#ECFDF5" : "transparent", boxShadow: passo === i ? "0 0 0 2px #10B981" : "none" }}>
              <span style={{ color: COR_CRM.suave }}>{i + 1}.</span><span>{t}</span>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ margin: "14px 0", fontSize: 15, lineHeight: 1.45, padding: "4px 6px", ...realce(r === "head") }}>Cole a linha acima dentro do <b>&lt;head&gt;</b> do site (em todas as páginas). Os popups ativos passam a aparecer automaticamente conforme as regras de cada um.</div>
      )}
      <div style={{ background: "#ECFDF5", border: "1px solid #A7F3D0", borderRadius: 9, padding: "11px 14px", fontSize: 13.5, color: "#065F46", lineHeight: 1.4, ...realce(r === "validar") }}>
        <b>Como validar</b><br />Acesse qualquer página do site com <code style={{ background: "#D1FAE5", padding: "1px 5px", borderRadius: 4 }}>?prosp_test=1</code> no fim da URL — o popup aparece na hora, ignorando regra de página e frequência.
      </div>
      <div style={{ background: "#F6F8F7", borderRadius: 9, padding: "10px 14px", marginTop: 12, fontSize: 13.5 }}>
        <div style={{ fontWeight: 600 }}>Domínios permitidos</div>
        <div style={{ color: COR_CRM.suave }}>lojamodelo.com.br, loja.lojamodelo.com.br</div>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}><BotaoCrm>Fechar</BotaoCrm></div>
    </div>
  </ModalCrm>
);

// ---------- aba Popups
export type ItemPopup = { nome: string; resumo: string; ativo: boolean; novo?: boolean };
export const POPUPS_LOJA: ItemPopup[] = [{ nome: "Barra frete grátis", resumo: "Frete grátis nas compras acima de R$ 299 · ao rolar · 1x/visitante", ativo: true }];
export const POPUP_BANHEIRO: ItemPopup = { nome: "Orçamento banheiro", resumo: "Vai reformar o banheiro? Receba seu orçamento em 24 horas · ao rolar · 1x/visitante", ativo: true, novo: true };
export const TelaPopups: React.FC<{ itens?: ItemPopup[]; realce?: string; sobre?: React.ReactNode; realceAba?: string }> = ({ itens = POPUPS_LOJA, realce: r, sobre, realceAba }) => (
  <TelaProsp aba="Popups" sobre={sobre} realceAba={realceAba}>
    <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
      <div style={realce(r === "site")}><SeletorCrm texto="Loja Modelo" estilo={{ minWidth: 170 }} /></div>
      <span style={{ flex: 1 }} />
      <div style={realce(r === "novo")}><BotaoCrm icone="mais" primario>Novo popup</BotaoCrm></div>
    </div>
    <CartaoCrm>
      {itens.map((p, i) => (
        <div key={p.nome} style={{ display: "flex", alignItems: "center", padding: "15px 20px", borderTop: i ? `1px solid ${COR_CRM.borda}` : "none", background: p.novo ? "#F0FDF4" : "transparent" }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 17, fontWeight: 600 }}>{p.nome} <SeloCrm fundo={COR_CRM.verdeClaro} cor="#047857">Ativo</SeloCrm></div>
            <div style={{ fontSize: 14, color: COR_CRM.suave }}>{p.resumo}</div>
          </div>
          <span style={{ fontSize: 15, marginRight: 22 }}>Pausar</span>
          <Icone nome="lapis" tam={16} />
          <span style={{ width: 20 }} />
          <Icone nome="lixeira" tam={16} cor="#DC2626" />
        </div>
      ))}
    </CartaoCrm>
  </TelaProsp>
);

// ---------- aba Formulários
const SubAbas: React.FC<{ ativa: number; realce?: boolean }> = ({ ativa, realce: r }) => (
  <div style={{ display: "inline-flex", background: "#EEF1F4", borderRadius: 9, padding: 4, marginBottom: 10, ...realce(r) }}>
    {[["Criados por nós", "modelo"], ["Detectados no site", "meta"]].map(([t, i], k) => (
      <div key={t} style={{ display: "flex", alignItems: "center", gap: 7, padding: "7px 14px", borderRadius: 7, fontSize: 15, color: k === ativa ? COR_CRM.texto : COR_CRM.suave, background: k === ativa ? "#FFFFFF" : "transparent" }}><Icone nome={i} tam={15} />{t}</div>
    ))}
  </div>
);
export const TelaFormCriados: React.FC<{ itens?: string[]; realce?: string; sobre?: React.ReactNode }> = ({ itens = [], realce: r, sobre }) => (
  <TelaProsp aba="Formulários" sobre={sobre}>
    <SubAbas ativa={0} realce={r === "sub"} />
    <div style={{ fontSize: 14.5, color: COR_CRM.suave, marginBottom: 12 }}>Formulários são colados direto numa página do site ou landing page (código de incorporação em cada um).</div>
    <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
      <SeletorCrm texto="Loja Modelo" estilo={{ minWidth: 170 }} />
      <span style={{ flex: 1 }} />
      <div style={realce(r === "novo")}><BotaoCrm icone="mais" primario>Novo formulário</BotaoCrm></div>
    </div>
    {itens.length ? (
      <CartaoCrm>
        {itens.map((n) => (
          <div key={n} style={{ display: "flex", alignItems: "center", padding: "15px 20px" }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 9, fontSize: 17, fontWeight: 600 }}>{n} <SeloCrm fundo={COR_CRM.verdeClaro} cor="#047857">Ativo</SeloCrm></div>
            <Icone nome="lapis" tam={16} /><span style={{ width: 20 }} /><Icone nome="lixeira" tam={16} cor="#DC2626" />
          </div>
        ))}
      </CartaoCrm>
    ) : (
      <div style={{ border: "1.5px dashed #D0D5DD", borderRadius: 12, height: 150, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, color: COR_CRM.suave, fontSize: 15 }}><Icone nome="modelo" tam={26} />Nenhum formulário neste site ainda.</div>
    )}
  </TelaProsp>
);

export type Detectado = { nome: string; campos: string[]; url: string; funil?: string; etapa?: string; tag?: string; capturar?: boolean; surge?: number };
export const DETECTADOS: Detectado[] = [
  { nome: "Fale conosco", campos: ["name", "email", "phone", "message"], url: "lojamodelo.com.br/contato" },
  { nome: "Peça seu orçamento", campos: ["nome", "whatsapp", "cidade", "tipo_obra"], url: "lojamodelo.com.br/orcamento" },
  { nome: "Receba as ofertas", campos: ["email"], url: "lojamodelo.com.br/ofertas" },
];
export const TelaDetectados: React.FC<{ ligado?: boolean; itens?: Detectado[]; realce?: string; mostra?: number }> = ({ ligado = true, itens = DETECTADOS, realce: r, mostra = 1 }) => (
  <TelaProsp aba="Formulários">
    <SubAbas ativa={1} realce={r === "sub"} />
    <div style={{ fontSize: 14.5, color: COR_CRM.suave, marginBottom: 12 }}>Detecta os formulários que já existem no site (com email/telefone) e deixa você mandar cada um para um funil diferente.</div>
    <CartaoCrm estilo={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 18px", marginBottom: 12 }}>
      <SeletorCrm texto="Loja Modelo" estilo={{ minWidth: 170 }} />
      <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, padding: "5px 8px", ...realce(r === "detectar") }}><Marca on={ligado} />Detectar formulários deste site</span>
    </CartaoCrm>
    <CartaoCrm estilo={{ opacity: mostra }}>
      {itens.map((d, i) => (
        <div key={d.nome} style={{ padding: "14px 18px", borderTop: i ? `1px solid ${COR_CRM.borda}` : "none", opacity: d.surge ?? 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 16.5, fontWeight: 600 }}>
            {d.nome}
            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13.5, fontWeight: 400, color: COR_CRM.suave, padding: "3px 6px", ...realce(r === `capturar${i}`) }}><Marca on={!!d.capturar} tam={15} />capturar</span>
          </div>
          <div style={{ display: "flex", gap: 5, margin: "6px 0 4px", ...realce(r === `campos${i}`), padding: r === `campos${i}` ? 3 : 0 }}>{d.campos.map((c) => <span key={c} style={{ fontSize: 12.5, background: COR_CRM.cinza, borderRadius: 4, padding: "1px 7px" }}>{c}</span>)}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13.5, color: "#047857", marginBottom: 9 }}><Icone nome="linkFora" tam={12} /> {d.url}</div>
          <div style={{ display: "flex", gap: 9 }}>
            {[["Funil", d.funil ?? "Selecione...", "funil"], ["Etapa", d.etapa ?? "Primeira etapa", "etapa"], ["Tag", d.tag ?? "Padrão do site", "tag"]].map(([rt, v, k]) => (
              <div key={rt} style={{ flex: 1, ...realce(r === `${k}${i}`) }}><div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 3 }}>{rt}</div><SeletorCrm texto={v} estilo={{ width: "100%" }} /></div>
            ))}
          </div>
          {!d.funil && d.capturar ? <div style={{ fontSize: 13, color: "#B45309", marginTop: 6 }}>Escolha um funil para este formulário capturar leads.</div> : null}
        </div>
      ))}
    </CartaoCrm>
  </TelaProsp>
);

// ---------- aba Métricas
const DIAS = Array.from({ length: 31 }, (_, i) => i + 1);
// visitantes acumulados no mês: dezembro até o dia 28, novembro inteiro
const acumulado = (total: number, ate: number, ruido: number) => {
  const pesos = DIAS.slice(0, ate).map((d) => 1 + 0.25 * Math.sin(d * ruido) + (d % 7 === 0 || d % 7 === 6 ? -0.3 : 0));
  const soma = pesos.reduce((a, b) => a + b, 0);
  let s = 0;
  return pesos.map((p) => (s += (p / soma) * total));
};
const NOV = acumulado(3894, 30, 1.3);
const DEZ = acumulado(4610, 28, 0.9);
export const METRICAS = {
  visitantes: 4610,
  leads: 138,
  metaVisitantes: 5000,
  metaLeads: 150,
};
const Grafico: React.FC<{ meta: boolean; largura: number; altura: number; progresso?: number }> = ({ meta, largura, altura, progresso = 1 }) => {
  const max = 6000;
  const x = (d: number) => 44 + ((d - 1) / 30) * (largura - 60);
  const y = (v: number) => altura - 26 - (v / max) * (altura - 40);
  const linha = (pts: number[], n = pts.length) => pts.slice(0, n).map((v, i) => `${i ? "L" : "M"}${x(i + 1)},${y(v)}`).join(" ");
  const nDez = Math.max(1, Math.round(DEZ.length * progresso));
  return (
    <svg width={largura} height={altura} style={{ fontFamily: FONTE_CRM }}>
      {[0, 1500, 3000, 4500, 6000].map((v) => (
        <g key={v}>
          <line x1={44} x2={largura - 16} y1={y(v)} y2={y(v)} stroke="#EEF1F4" />
          <text x={38} y={y(v) + 4} fontSize={11} fill="#667085" textAnchor="end">{v}</text>
        </g>
      ))}
      {DIAS.filter((d) => d % 3 === 1).map((d) => <text key={d} x={x(d)} y={altura - 8} fontSize={11} fill="#667085" textAnchor="middle">{d < 10 ? `0${d}` : d}</text>)}
      <path d={`${linha(NOV)} L${x(30)},${y(0)} L${x(1)},${y(0)} Z`} fill="rgba(148,163,184,0.15)" />
      <path d={linha(NOV)} fill="none" stroke="#94A3B8" strokeWidth={2} />
      <path d={`${linha(DEZ, nDez)} L${x(nDez)},${y(0)} L${x(1)},${y(0)} Z`} fill="rgba(34,197,94,0.15)" />
      <path d={linha(DEZ, nDez)} fill="none" stroke="#22C55E" strokeWidth={2.6} />
      {meta ? (
        <>
          <line x1={x(1)} x2={x(31)} y1={y(0)} y2={y(METRICAS.metaVisitantes)} stroke="#F59E0B" strokeWidth={2} strokeDasharray="6 5" />
          <text x={x(31) - 4} y={y(METRICAS.metaVisitantes) - 8} fontSize={12} fill="#B45309" textAnchor="end">Meta 5.000</text>
        </>
      ) : null}
    </svg>
  );
};
const CartaoMes: React.FC<{ icone: string; rotulo: string; valor: string; variacao: string; meta?: string; metaN?: number; projecao?: string; editando?: string; cor?: string; realce?: boolean }> = ({ icone, rotulo, valor, variacao, meta, metaN, projecao, editando, cor, realce: r }) => (
  <CartaoCrm estilo={{ flex: 1, padding: "16px 20px", ...realce(r) }}>
    <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, letterSpacing: 0.6, color: "#475467" }}><Icone nome={icone} tam={15} />{rotulo}<span style={{ flex: 1 }} /><Icone nome="lapis" tam={15} cor={COR_CRM.suave} /></div>
    <div style={{ fontSize: 30, fontWeight: 700, color: cor, marginTop: 4 }}>{valor}</div>
    <div style={{ fontSize: 14, color: "#16A34A", fontWeight: 500 }}>↗ {variacao}</div>
    {editando !== undefined ? (
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
        <span style={{ fontSize: 14 }}>Meta</span>
        <div style={{ width: 120, height: 34, border: "2px solid #10B981", borderRadius: 7, display: "flex", alignItems: "center", padding: "0 10px", fontSize: 15 }}>{editando}</div>
        <span style={{ width: 30, height: 30, borderRadius: 6, background: VERDE_BOTAO, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>
      </div>
    ) : meta ? (
      <div style={{ marginTop: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, color: "#475467" }}><span>{meta}</span><b style={{ color: "#047857" }}>{Math.round((metaN ?? 0) * 100)}%</b></div>
        <div style={{ height: 8, borderRadius: 4, background: "#EEF1F4", marginTop: 5, overflow: "hidden" }}><div style={{ width: `${Math.min(100, (metaN ?? 0) * 100)}%`, height: "100%", background: "linear-gradient(90deg, #22C55E, #059669)" }} /></div>
        {projecao ? <div style={{ fontSize: 13, color: COR_CRM.suave, marginTop: 5 }}>{projecao}</div> : null}
      </div>
    ) : (
      <div style={{ fontSize: 13.5, color: COR_CRM.suave, marginTop: 8 }}>Selecione um site para definir a meta</div>
    )}
  </CartaoCrm>
);
const Indicador: React.FC<{ icone: string; rotulo: string; valor: string; cor?: string; on?: boolean }> = ({ icone, rotulo, valor, cor, on }) => (
  <CartaoCrm estilo={{ flex: 1, padding: "14px 18px", ...realce(on) }}>
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, letterSpacing: 0.6, color: "#475467" }}><Icone nome={icone} tam={14} />{rotulo}</div>
    <div style={{ fontSize: 28, fontWeight: 700, color: cor, marginTop: 2 }}>{valor}</div>
  </CartaoCrm>
);
const ImpLeads: React.FC<{ largura: number }> = ({ largura }) => {
  const imp = DIAS.slice(0, 28).map((d) => 80 + 40 * Math.sin(d * 0.7) + d * 1.6);
  const lea = imp.map((v, i) => v * (0.035 + 0.01 * Math.sin(i)));
  const x = (i: number) => 36 + (i / 27) * (largura - 50);
  const y = (v: number) => 190 - (v / 200) * 170;
  const p = (a: number[]) => a.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
  return (
    <svg width={largura} height={210} style={{ fontFamily: FONTE_CRM }}>
      {[0, 50, 100, 150, 200].map((v) => <g key={v}><line x1={36} x2={largura - 10} y1={y(v)} y2={y(v)} stroke="#EEF1F4" /><text x={30} y={y(v) + 4} fontSize={10.5} fill="#667085" textAnchor="end">{v}</text></g>)}
      <path d={`${p(imp)} L${x(27)},${y(0)} L${x(0)},${y(0)} Z`} fill="rgba(14,165,233,0.14)" />
      <path d={p(imp)} fill="none" stroke="#0EA5E9" strokeWidth={2} />
      <path d={p(lea)} fill="none" stroke="#22C55E" strokeWidth={2} />
    </svg>
  );
};
export const ORIGENS = [["Popup Orçamento banheiro", 84], ["Fale conosco", 31], ["Peça seu orçamento", 23]] as const;
export type Metricas = {
  todos?: boolean;
  meta?: boolean;
  editando?: string;
  rolagem?: number;
  aviso?: number;
  realce?: string;
  lista?: number;
  grafico?: number;
};
export const TelaMetricas: React.FC<Metricas & { realceAba?: string; realceMenu?: boolean }> = ({ todos, meta, editando, rolagem = 0, aviso = 0, realce: r, lista, grafico = 1, realceAba, realceMenu }) => (
  <TelaProsp aba="Métricas" realceAba={realceAba} realceMenu={realceMenu}>
    <div style={{ transform: `translateY(${-rolagem}px)` }}>
      <div style={{ position: "relative", display: "inline-block", marginBottom: 14, ...realce(r === "site") }}>
        <SeletorCrm texto={todos ? "Todos os sites" : "Loja Modelo"} estilo={{ minWidth: 190 }} />
        {lista !== undefined ? <ListaAberta opcoes={["Todos os sites", "Loja Modelo", "Blog da Loja Modelo"]} marcada={lista} largura={230} /> : null}
      </div>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
        <SeletorCrm texto="Dezembro de 2026" estilo={{ minWidth: 200 }} />
        <span style={{ flex: 1 }} />
        <div style={{ display: "flex", background: "#EEF1F4", borderRadius: 9, padding: 4 }}>{["Visitantes", "Leads"].map((t, i) => <div key={t} style={{ padding: "6px 14px", borderRadius: 7, fontSize: 15, background: i ? "transparent" : "#FFFFFF" }}>{t}</div>)}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
        <CartaoMes icone="contatos" rotulo="VISITANTES" valor="4.610" variacao="18,4% (+716)" realce={r === "visitantes"} editando={editando} meta={meta && !todos ? "Meta 5.000" : undefined} metaN={4610 / 5000} projecao={meta && !todos ? "Projeção no ritmo atual: 5.104 até 31/12" : undefined} />
        <div style={{ fontSize: 14, fontWeight: 600, color: "#475467", whiteSpace: "nowrap", ...realce(r === "conversao") }}>2,99% →</div>
        <CartaoMes icone="brilho" rotulo="LEADS" valor="138" cor="#047857" variacao="26,6% (+29)" realce={r === "leads"} meta={meta && !todos ? "Meta 150" : undefined} metaN={138 / 150} projecao={meta && !todos ? "Projeção no ritmo atual: 153 até 31/12" : undefined} />
      </div>
      <CartaoCrm estilo={{ padding: "14px 18px", marginBottom: 22, ...realce(r === "grafico") }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 600 }}>Visitantes acumulados no mês<span style={{ fontSize: 13.5, fontWeight: 400, color: COR_CRM.suave }}>Comparado com novembro</span></div>
        <Grafico meta={!!meta && !todos} largura={1240} altura={250} progresso={grafico} />
        <div style={{ display: "flex", justifyContent: "center", gap: 18, fontSize: 13, color: COR_CRM.suave }}><span style={{ color: "#64748B" }}>● Mês anterior</span><span style={{ color: "#16A34A" }}>● Mês atual</span>{meta && !todos ? <span style={{ color: "#B45309" }}>- - Meta</span> : null}</div>
        <div style={{ fontSize: 13.5, color: "#475467", marginTop: 6 }}>Conversão visitante → lead: <b>2,99%</b> contra novembro: 2,80%</div>
      </CartaoCrm>
      <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 10 }}>Desempenho dos popups e formulários</div>
      <div style={{ display: "flex", background: "#EEF1F4", borderRadius: 9, padding: 4, marginBottom: 12, width: "fit-content" }}>{["Dia", "Mês", "Tudo"].map((t) => <div key={t} style={{ padding: "6px 14px", borderRadius: 7, fontSize: 15, background: t === "Mês" ? "#FFFFFF" : "transparent" }}>{t}</div>)}</div>
      {aviso > 0 ? (
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: AMARELO.fundo, border: `1px solid ${AMARELO.borda}`, borderRadius: 9, padding: "11px 15px", fontSize: 14.5, color: AMARELO.texto, marginBottom: 12, opacity: aviso, ...realce(r === "aviso") }}>
          <Icone nome="info" tam={17} cor="#D97706" />
          <span><b>3 envios não viraram lead</b> — telefone inválido e sem e-mail. Os dados ficaram guardados para resgate. Peça o WhatsApp com DDD como campo obrigatório.</span>
        </div>
      ) : null}
      <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
        <Indicador icone="olho" rotulo="IMPRESSÕES" valor="3.120" on={r === "impressoes"} />
        <Indicador icone="cursor" rotulo="ENVIOS / CLIQUES" valor="152" on={r === "envios"} />
        <Indicador icone="pessoaMais" rotulo="LEADS CAPTURADOS" valor="138" cor="#047857" on={r === "capturados"} />
        <Indicador icone="sobe" rotulo="CONVERSÃO" valor="4,4%" cor="#047857" on={r === "conv"} />
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
        <CartaoCrm estilo={{ flex: 1, padding: "14px 16px", ...realce(r === "porDia") }}>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Impressões × Leads por dia</div>
          <ImpLeads largura={600} />
        </CartaoCrm>
        <CartaoCrm estilo={{ flex: 1, padding: "14px 16px", ...realce(r === "origem") }}>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Leads por origem</div>
          {ORIGENS.map(([n, v]) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span style={{ width: 200, fontSize: 13.5, textAlign: "right", color: "#475467" }}>{n}</span>
              <div style={{ width: (v / 90) * 340, height: 34, background: "#22C55E", borderRadius: 3 }} />
              <span style={{ fontSize: 14, fontWeight: 600 }}>{v}</span>
            </div>
          ))}
        </CartaoCrm>
      </div>
      <CartaoCrm estilo={{ marginBottom: 12, ...realce(r === "tabelaPopups") }}>
        <div style={{ padding: "12px 18px", fontSize: 15, fontWeight: 600 }}>Popups &amp; formulários criados</div>
        <div style={{ display: "grid", gridTemplateColumns: "2.2fr 1.2fr 1fr 1fr .8fr .9fr", padding: "8px 18px", fontSize: 12.5, color: COR_CRM.suave, letterSpacing: 0.5, background: "#F9FAFB" }}>{["ORIGEM", "TIPO", "IMPRESSÕES", "ENVIOS / CLIQUES", "LEADS", "CONVERSÃO"].map((t, i) => <span key={t} style={{ textAlign: i > 1 ? "right" : "left" }}>{t}</span>)}</div>
        {[["Orçamento banheiro", "Popup", "2.380", "118", "84", "3,5%"], ["Barra frete grátis", "CTA WhatsApp", "740", "34", "—", "4,6%"]].map((l) => (
          <div key={l[0]} style={{ display: "grid", gridTemplateColumns: "2.2fr 1.2fr 1fr 1fr .8fr .9fr", padding: "11px 18px", fontSize: 15, borderTop: `1px solid ${COR_CRM.borda}` }}>
            {l.map((c, i) => <span key={i} style={{ textAlign: i > 1 ? "right" : "left", color: i === 5 ? "#047857" : undefined, fontWeight: i === 5 ? 600 : 400 }}>{i === 1 ? <SeloCrm fundo={c === "Popup" ? "#E0F2FE" : COR_CRM.verdeClaro} cor={c === "Popup" ? "#0369A1" : "#047857"}>{c}</SeloCrm> : c}</span>)}
          </div>
        ))}
      </CartaoCrm>
      <CartaoCrm estilo={realce(r === "tabelaDetectados")}>
        <div style={{ padding: "12px 18px", fontSize: 15, fontWeight: 600 }}>Formulários detectados no site <span style={{ fontWeight: 400, fontSize: 13.5, color: COR_CRM.suave }}>(sem impressão — só leads)</span></div>
        {[["Fale conosco", "31"], ["Peça seu orçamento", "23"], ["Receba as ofertas", "0"]].map(([n, v]) => (
          <div key={n} style={{ display: "flex", padding: "11px 18px", fontSize: 15, borderTop: `1px solid ${COR_CRM.borda}` }}><span style={{ flex: 1 }}>{n}</span>{v}</div>
        ))}
      </CartaoCrm>
    </div>
  </TelaProsp>
);

// ---------- aba SDR
export const REUNIOES = [
  ["Paula Mendes", "Construtora Horizonte", "+55 81 90000-4471", "05/01 · 10:00", "Agendada"],
  ["Ricardo Alves", "Alves Arquitetura", "+55 81 90000-2318", "05/01 · 15:30", "Agendada"],
  ["Fernanda Lima", "Studio FL Interiores", "+55 81 90000-7720", "30/12 · 09:00", "Agendada"],
  ["Jorge Pacheco", "Pacheco Engenharia", "+55 81 90000-1095", "22/12 · 14:00", "Realizada"],
] as const;
export const TelaSdr: React.FC<{ realce?: string; numeros?: number; linhas?: number }> = ({ realce: r, numeros = 1, linhas = REUNIOES.length }) => (
  <TelaProsp aba="SDR">
    <div style={{ display: "flex", background: "#EEF1F4", borderRadius: 9, padding: 4, marginBottom: 14, width: "fit-content" }}>{["Dia", "Mês", "Tudo"].map((t) => <div key={t} style={{ padding: "6px 14px", borderRadius: 7, fontSize: 15, background: t === "Mês" ? "#FFFFFF" : "transparent" }}>{t}</div>)}</div>
    <div style={{ display: "flex", gap: 12, marginBottom: 10 }}>
      <Indicador icone="robo" rotulo="CONVERSAS ATENDIDAS PELA ANA" valor={String(Math.round(64 * numeros))} on={r === "conversas"} />
      <Indicador icone="anexo" rotulo="LINKS ENVIADOS" valor={String(Math.round(27 * numeros))} on={r === "links"} />
      <Indicador icone="calendario" rotulo="REUNIÕES AGENDADAS" valor={String(Math.round(12 * numeros))} cor="#047857" on={r === "reunioes"} />
      <Indicador icone="sobe" rotulo="LINK → REUNIÃO" valor={`${(44.4 * numeros).toFixed(1).replace(".", ",")}%`} cor="#047857" on={r === "taxa"} />
    </div>
    <div style={{ display: "flex", gap: 22, fontSize: 14.5, color: "#475467", marginBottom: 16 }}><span>Transferidas para humano: <b>9</b></span><span>Reuniões canceladas: <b>1</b></span></div>
    <CartaoCrm estilo={realce(r === "tabela")}>
      <div style={{ padding: "12px 18px", fontSize: 15, fontWeight: 600 }}>Reuniões agendadas</div>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1.6fr 1.4fr 1.4fr .9fr .9fr", padding: "8px 18px", fontSize: 12.5, letterSpacing: 0.5, color: COR_CRM.suave, background: "#F9FAFB" }}>{["PESSOA", "EMPRESA", "WHATSAPP", "REUNIÃO", "CONVERSA", "SITUAÇÃO"].map((t) => <span key={t}>{t}</span>)}</div>
      {REUNIOES.slice(0, linhas).map(([p, e, w, d, s]) => (
        <div key={p} style={{ display: "grid", gridTemplateColumns: "1.4fr 1.6fr 1.4fr 1.4fr .9fr .9fr", alignItems: "center", padding: "11px 18px", fontSize: 14.5, borderTop: `1px solid ${COR_CRM.borda}` }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}><Avatar nome={p} tam={26} />{p}</span>
          <span>{e}</span>
          <span style={{ color: COR_CRM.suave }}>{w}</span>
          <span>{d} <span style={{ color: "#0369A1", fontSize: 13 }}>· Meet</span></span>
          <span style={{ color: "#047857" }}>Ver conversa</span>
          <span><SeloCrm fundo={s === "Agendada" ? "#E0F2FE" : COR_CRM.verdeClaro} cor={s === "Agendada" ? "#0369A1" : "#047857"}>{s}</SeloCrm></span>
        </div>
      ))}
    </CartaoCrm>
  </TelaProsp>
);

// ---------- card do Marcos com a origem da Prospecção
export const TelaCardProsp: React.FC<{ aba?: string; realce?: string }> = ({ aba = "Histórico", realce: r }) => {
  const Dado: React.FC<{ rt: string; v: string }> = ({ rt, v }) => (
    <div><div style={{ fontSize: 12.5, color: "#5EEAD4" }}>{rt}</div><div style={{ fontSize: 15 }}>{v}</div></div>
  );
  return (
    <TelaCrm ativo="kanban">
      <div style={{ padding: "0 90px", marginTop: -14 }}>
        <div style={{ fontSize: 14.5, color: "#475467", marginBottom: 12 }}>← Voltar</div>
        <div style={{ borderRadius: 13, padding: "22px 24px", color: "#FFFFFF", display: "flex", background: "linear-gradient(100deg, #047A70 0%, #064E47 55%, #0F2E2B 100%)" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 30, fontWeight: 700 }}>Marcos Oliveira</div>
            <div style={{ display: "flex", gap: 7, margin: "9px 0 14px", ...realce(r === "tag"), width: "fit-content", padding: 3 }}>
              <span style={{ fontSize: 13, background: "#22C55E", borderRadius: 999, padding: "2px 11px" }}>Popup banheiro</span>
              <span style={{ fontSize: 13, border: "1px solid rgba(255,255,255,0.4)", borderRadius: 999, padding: "1px 11px" }}>+ Tags</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: 11 }}>
              <Dado rt="Telefone" v="+5581900001234" />
              <Dado rt="E-mail" v="Não informado" />
              <Dado rt="Empresa" v="Não informado" />
              <Dado rt="Valor" v="R$ 0,00" />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
            <div style={{ background: "rgba(0,0,0,0.2)", borderRadius: 8, padding: "8px 11px", width: 208, ...realce(r === "funil") }}>
              <div style={{ fontSize: 12.5, marginBottom: 4 }}>Funil</div>
              <div style={{ height: 32, border: "1px solid #2DD4BF", borderRadius: 6, display: "flex", alignItems: "center", padding: "0 9px", fontSize: 12.5 }}>Vendas</div>
              <div style={{ fontSize: 12.5, marginTop: 5 }}>● Etapa: Novo Lead</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#14B8A6", borderRadius: 7, padding: "7px 13px", fontSize: 14.5 }}><Icone nome="enviar" tam={14} /> Abrir Conversa</div>
          </div>
        </div>
        <div style={{ display: "flex", background: "#FFFFFF", borderRadius: 9, padding: 5, margin: "14px 0", gap: 2 }}>
          {["Resumo", "Histórico", "Observações", "Anexos", "Orçamentos", "Tarefas", "Conversas", "Lembretes"].map((t) => (
            <div key={t} style={{ padding: "7px 12px", fontSize: 14.5, color: t === aba ? COR_CRM.texto : COR_CRM.suave, background: t === aba ? COR_CRM.cinza : "transparent", borderRadius: 6 }}>{t}</div>
          ))}
        </div>
        <CartaoCrm estilo={{ padding: "12px 22px" }}>
          {[
            ["28/12, 21:42", "Lead capturado via Prospecção", "Popup: Orçamento banheiro · Tag: Popup banheiro · Site: Loja Modelo"],
            ["28/12, 21:42", "Card criado no funil Vendas, etapa Novo Lead", "Origem: Site"],
          ].map(([d, t, s], i) => (
            <div key={t} style={{ display: "flex", gap: 14, padding: "11px 8px", fontSize: 15, borderBottom: i ? "none" : `1px solid ${COR_CRM.borda}`, background: i ? "transparent" : "#ECFDF5", borderRadius: 7, ...realce(!i && r === "historico") }}>
              <span style={{ color: COR_CRM.suave, width: 104, flexShrink: 0 }}>{d}</span>
              <div><div style={{ fontWeight: i ? 400 : 600, color: i ? COR_CRM.texto : "#047857" }}>{t}</div><div style={{ fontSize: 13.5, color: COR_CRM.suave }}>{s}</div></div>
            </div>
          ))}
        </CartaoCrm>
      </div>
    </TelaCrm>
  );
};

// ---------- o site da loja, no computador
export const TelaSiteLoja: React.FC<{ url?: string; popup?: number; p?: Popup; teste?: boolean; escurece?: number }> = ({ url = `${SITE}/banheiro`, popup = 0, p = POPUP, teste, escurece }) => (
  <div style={{ width: LARGURA_CRM, height: ALTURA_CRM, background: "#FAF8F5", fontFamily: FONTE_CRM, position: "relative", overflow: "hidden", color: "#1F2937" }}>
    <div style={{ height: 46, background: "#F1F3F4", display: "flex", alignItems: "center", padding: "0 16px", gap: 12, borderBottom: "1px solid #E5E7EB" }}>
      <Icone nome="voltar" tam={16} cor="#5F6368" />
      <div style={{ flex: 1, height: 32, background: "#FFFFFF", borderRadius: 16, display: "flex", alignItems: "center", gap: 8, padding: "0 16px", fontSize: 15, color: "#202124" }}><Icone nome="cadeado" tam={13} cor="#5F6368" />{url}</div>
    </div>
    <div style={{ height: 74, display: "flex", alignItems: "center", padding: "0 70px", gap: 34, fontSize: 15.5, color: "#374151", background: "#FFFFFF", borderBottom: "1px solid #EEE" }}>
      <b style={{ color: "#B45309", fontSize: 24, letterSpacing: 2, flex: 1 }}>LOJA MODELO</b>
      {["Pisos", "Banheiro", "Cozinha", "Tintas", "Ofertas"].map((t) => <span key={t} style={{ fontWeight: t === "Banheiro" ? 700 : 400, color: t === "Banheiro" ? "#B45309" : undefined }}>{t}</span>)}
      <span style={{ background: "#B45309", color: "#FFFFFF", borderRadius: 8, padding: "9px 16px", fontWeight: 600 }}>Fale conosco</span>
    </div>
    <div style={{ display: "flex", gap: 40, padding: "46px 70px 30px", alignItems: "center" }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, letterSpacing: 2, color: "#B45309", fontWeight: 600 }}>BANHEIRO</div>
        <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.1, marginTop: 8 }}>O banheiro novo<br />começa aqui</div>
        <div style={{ fontSize: 18, color: "#6B7280", marginTop: 12, lineHeight: 1.45 }}>Porcelanatos, louças, metais e espelhos para cada estilo de reforma.</div>
      </div>
      <div style={{ borderRadius: 18, overflow: "hidden" }}><FotoBanheiro w={560} h={300} /></div>
    </div>
    <div style={{ display: "flex", gap: 22, padding: "0 70px" }}>
      {[["Porcelanato acetinado 60x60", "R$ 89,90 /m²"], ["Cuba de apoio oval", "R$ 329,00"], ["Misturador monocomando", "R$ 459,00"], ["Espelho redondo 60 cm", "R$ 279,00"]].map(([n, v]) => (
        <div key={n} style={{ flex: 1, background: "#FFFFFF", borderRadius: 14, padding: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ height: 150, borderRadius: 10, background: "linear-gradient(135deg, #EEE7DC, #D9CDBB)" }} />
          <div style={{ fontSize: 15.5, fontWeight: 600, marginTop: 10 }}>{n}</div>
          <div style={{ fontSize: 15, color: "#B45309", fontWeight: 700 }}>{v}</div>
        </div>
      ))}
    </div>
    {teste ? <div style={{ position: "absolute", left: 14, top: 58, background: "#0F172A", color: "#FFFFFF", borderRadius: 7, padding: "5px 11px", fontSize: 13, fontWeight: 600, zIndex: 6 }}>🔧 Prospecção · modo teste</div> : null}
    <div style={{ position: "absolute", inset: 0, top: 46, background: `rgba(15,23,42,${0.55 * (escurece ?? popup)})` }} />
    {popup > 0 ? (
      <div style={{ position: "absolute", left: (LARGURA_CRM - 860) / 2, top: 170, opacity: popup, transform: `scale(${0.94 + 0.06 * popup})`, zIndex: 5 }}>
        <CaixaPopup p={p} largura={860} fonte={16} />
      </div>
    ) : null}
  </div>
);

// ---------- celular: o mesmo popup no site e a conversa no WhatsApp
export const SiteCelular: React.FC<{ popup?: number; p?: Popup }> = ({ popup = 1, p = POPUP }) => (
  <div style={{ position: "absolute", inset: 0, background: "#FAF8F5", fontFamily: FONTE_CRM }}>
    <div style={{ height: 50 }} />
    <div style={{ height: 40, margin: "0 14px", background: "#F1F3F4", borderRadius: 20, display: "flex", alignItems: "center", gap: 6, padding: "0 14px", fontSize: 13.5, color: "#202124" }}><Icone nome="cadeado" tam={11} cor="#5F6368" />{SITE}/banheiro</div>
    <div style={{ padding: "18px 18px 0" }}>
      <b style={{ color: "#B45309", fontSize: 18, letterSpacing: 2 }}>LOJA MODELO</b>
      <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.1, marginTop: 18 }}>O banheiro novo começa aqui</div>
      <div style={{ borderRadius: 14, overflow: "hidden", marginTop: 14 }}><FotoBanheiro w={354} h={200} /></div>
    </div>
    <div style={{ position: "absolute", inset: 0, background: `rgba(15,23,42,${0.55 * popup})` }} />
    <div style={{ position: "absolute", left: 14, top: 96, opacity: popup, transform: `translateY(${(1 - popup) * 30}px)` }}>
      <CaixaPopup p={p} largura={362} celular fonte={13.5} />
    </div>
  </div>
);
export const WhatsCelular: React.FC<{ texto: string }> = ({ texto }) => (
  <div style={{ position: "absolute", inset: 0, background: "#EFEAE2", fontFamily: FONTE_CRM, display: "flex", flexDirection: "column" }}>
    <div style={{ height: 112, background: "#075E54", display: "flex", alignItems: "flex-end", gap: 10, padding: "0 14px 14px", color: "#FFFFFF" }}>
      <Icone nome="voltar" tam={20} cor="#FFFFFF" />
      <div style={{ width: 38, height: 38, borderRadius: 19, background: "#B45309", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>LM</div>
      <div><div style={{ fontSize: 17, fontWeight: 600 }}>Loja Modelo</div><div style={{ fontSize: 12.5, opacity: 0.8 }}>Conta comercial</div></div>
    </div>
    <div style={{ flex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 16 }}>
      <div style={{ background: "#FFF5C4", borderRadius: 8, padding: "6px 12px", fontSize: 12, color: "#54656F", textAlign: "center", width: 280 }}>As mensagens são protegidas com a criptografia de ponta a ponta.</div>
    </div>
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, padding: "10px 10px 34px" }}>
      <div style={{ flex: 1, background: "#FFFFFF", borderRadius: 22, padding: "11px 16px", fontSize: 16, lineHeight: 1.35, color: "#111B21", boxShadow: "0 0 0 2px #25D366" }}>{texto}</div>
      <div style={{ width: 46, height: 46, borderRadius: 23, background: "#00A884", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icone nome="enviar" tam={20} cor="#FFFFFF" /></div>
    </div>
  </div>
);
