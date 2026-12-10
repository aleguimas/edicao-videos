import type React from "react";
import { AbsoluteFill, Audio, Easing, getStaticFiles, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import {
  Capitulo,
  CardAguardando,
  Cartela,
  Clarao,
  Etiqueta,
  Frase,
  FundoFilme,
  Gancho,
  k01,
  Legenda,
  Notificacao,
  Numero,
  Parceria,
  Processo,
  Tarja,
} from "./Elementos";
import { degrade, FILTRO_COR, type Tema, TITULO } from "./fonte";
import legendas from "./legendas.json";
import { LogoSB } from "./LogoSB";

const LEGENDAS = legendas as Record<string, { s: number; texto: string }[]>;
import { type Bloco, BLOCOS, bloco, CAM, DURACAO, fimDe, FOLGA, FPS, ganhoDb, proxy, q } from "./montagem";

// Apresentação da SB Plast, novo cliente do Simplí CRM (16:9): gancho, vinheta com a logo
// animada, tour pela fábrica com o Vitor (parte 1, identidade SB) e trechos do treinamento
// do time comercial (parte 2, identidade Simplí), encerramento com as duas marcas.

const RAMPA = 2; // quadros de rampa de volume em cada emenda

// ---------- um trecho de fala (vídeo + áudio do mesmo arquivo)
const Clipe: React.FC<{ readonly bl: Bloco }> = ({ bl }) => {
  const f = useCurrentFrame();
  const p = proxy(bl);
  const cam = CAM[bl.id] ?? { x: p.w / 2, y: p.h / 2, z: 1 };
  // aproximação lenta dentro do trecho + leve "batida" de zoom na entrada (disfarça a emenda)
  const lento = 1 + 0.035 * (f / bl.dur);
  const batida = 1 + 0.04 * (1 - k01(f, 0, 6));
  const s = (1920 / p.w) * cam.z * lento * batida;
  const larg = p.w * s;
  const alt = p.h * s;
  const tx = Math.min(0, Math.max(1920 - larg, 960 - cam.x * s));
  const ty = Math.min(0, Math.max(1080 - alt, 540 - cam.y * s));
  const g = Math.pow(10, ganhoDb(bl.id) / 20);
  // cópia ainda sendo convertida: aviso no lugar (o Studio para inteiro se o vídeo não existe)
  if (!getStaticFiles().some((x) => x.name === p.src)) {
    return (
      <AbsoluteFill style={{ background: "#111", alignItems: "center", justifyContent: "center", color: "#888", fontSize: 40, fontFamily: "sans-serif" }}>
        convertendo {p.src}…
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "black" }}>
      <OffthreadVideo
        src={staticFile(p.src)}
        trimBefore={Math.round(FOLGA * FPS)}
        volume={(v) => g * Math.min(1, v / RAMPA, (bl.dur - v) / RAMPA)}
        style={{ position: "absolute", left: tx, top: ty, width: larg, height: alt, filter: `${FILTRO_COR} blur(${(1 - k01(f, 0, 4)) * 5}px)` }}
      />
    </AbsoluteFill>
  );
};

// imagem de apoio do tour, sem som (a voz continua por baixo)
const Apoio: React.FC<{ readonly s: number; readonly dur: number }> = ({ s, dur }) => {
  const f = useCurrentFrame();
  const z = 1.04 + 0.05 * (f / dur);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo muted src={staticFile(`midia/blocos/apoio-${s}.mp4`)} style={{ width: "100%", height: "100%", scale: String(z), filter: FILTRO_COR }} />
    </AbsoluteFill>
  );
};

// ---------- vinheta: logo da SB Plast montada + slogan
const Vinheta: React.FC<{ readonly dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const move = k01(f, 70, 92, Easing.inOut(Easing.cubic));
  const t1 = k01(f, 84, 98);
  const t2 = k01(f, 92, 106);
  const sai = 1 - k01(f, dur - 10, dur, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      <FundoFilme tema="sb" />
      <AbsoluteFill style={{ opacity: sai, scale: String(1 + (1 - sai) * 0.06) }}>
        <div style={{ position: "absolute", left: 960 - 400 - move * 480, top: 540 - 400, width: 800, height: 800, scale: String(1 - move * 0.22) }}>
          <LogoSB tam={800} />
        </div>
        <div style={{ position: "absolute", left: 860, top: 330, opacity: t1 }}>
          <Etiqueta tema="sb" tam={24}>
            INDÚSTRIA DE EMBALAGENS · DESDE 1992
          </Etiqueta>
          <div style={{ ...TITULO, fontSize: 92, color: "white", letterSpacing: -3, lineHeight: 1, marginTop: 22, translate: `${(1 - t1) * 40}px 0` }}>TRANSFORMANDO</div>
          <div style={{ ...TITULO, fontSize: 92, color: "white", letterSpacing: -3, lineHeight: 1, translate: `${(1 - t1) * 40}px 0` }}>PLÁSTICO.</div>
          <div style={{ ...TITULO, fontSize: 92, letterSpacing: -3, lineHeight: 1.05, ...degrade("sb"), opacity: t2, translate: `${(1 - t2) * 40}px 0` }}>CONSTRUINDO</div>
          <div style={{ ...TITULO, fontSize: 92, letterSpacing: -3, lineHeight: 1.05, ...degrade("sb"), opacity: t2, translate: `${(1 - t2) * 40}px 0` }}>PARCERIAS.</div>
        </div>
      </AbsoluteFill>
      <Clarao dur={10} />
    </AbsoluteFill>
  );
};

// ---------- encerramento
const Encerramento: React.FC<{ readonly dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const a = k01(f, 6, 22);
  const b = k01(f, 14, 30);
  const c = k01(f, 40, 56);
  const preto = k01(f, dur - 30, dur, Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <FundoFilme tema="sb" />
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ opacity: a }}>
          <Etiqueta tema="simpli" tam={26}>
            NOVO CLIENTE SIMPLÍ CRM
          </Etiqueta>
        </div>
        <div style={{ display: "flex", gap: 30, marginTop: 24, ...TITULO, fontSize: 120, letterSpacing: -4, lineHeight: 1 }}>
          <span style={{ color: "white", opacity: a, translate: `0 ${(1 - a) * 40}px` }}>BEM-VINDA,</span>
          <span style={{ ...degrade("simpli"), opacity: b, translate: `0 ${(1 - b) * 40}px` }}>SB PLAST!</span>
        </div>
        <div style={{ marginTop: 60 }}>
          <Parceria tam={1.05} de={30} />
        </div>
        <div style={{ fontFamily: TITULO.fontFamily, fontWeight: 600, fontSize: 34, color: "rgba(255,255,255,0.82)", marginTop: 54, opacity: c }}>Transformando plástico. Construindo parcerias.</div>
      </AbsoluteFill>
      <Clarao dur={10} />
      <AbsoluteFill style={{ background: "black", opacity: preto }} />
    </AbsoluteFill>
  );
};

// ---------- capítulos: [parte, título, tema, primeiro bloco, último bloco, etapa do processo]
type Cap = [string, string, Tema, string, string, number?];
const P1 = "PARTE 1 · A FÁBRICA";
const P2 = "PARTE 2 · SIMPLÍ CRM";
const CAPITULOS: Cap[] = [
  [P1, "EXTRUSÃO", "sb", "f1a", "f1b", 0],
  [P1, "IMPRESSÃO", "sb", "f3a", "f4", 1],
  [P1, "CORTE & SOLDA", "sb", "f5b", "f5b", 2],
  [P1, "EXPEDIÇÃO", "sb", "f5c", "f5c", 3],
  [P1, "33 ANOS DE HISTÓRIA", "sb", "f6a", "f6c"],
  [P1, "PADRÃO ALIMENTÍCIO", "sb", "f8a", "f8c"],
  [P1, "AUTOMAÇÃO", "sb", "f7", "f7"],
  [P1, "RENOVAÇÃO E ENERGIA SOLAR", "sb", "f9a", "f9b"],
  [P2, "O PROJETO", "simpli", "s1a", "s1c"],
  [P2, "IA NO PRIMEIRO ATENDIMENTO", "simpli", "s2a", "s2b"],
  [P2, "O PASSE PARA O VENDEDOR", "simpli", "s3a", "s3b"],
  [P2, "DADOS QUE VIRAM VENDA", "simpli", "s5a", "s5b"],
  [P2, "AGUARDANDO HUMANO", "simpli", "s6a", "s6b"],
  [P2, "ESTEIRA DE ORÇAMENTOS", "simpli", "s7a", "s7d"],
  [P2, "QUEM FECHA A VENDA", "simpli", "s8", "s8"],
  [P2, "A IA NÃO INVENTA", "simpli", "s9a", "s9b"],
];

// ---------- trilhas: volume por quadro (alto na vinheta/cartela/encerramento, baixo sob a fala)
const BAIXO = 0.12;
const ALTO = 0.5;
const VOZ_LONGE = 0.05; // sob o Vitor no treinamento (voz distante, com legenda)
const envelope = (pontos: [number, number][]) => (v: number) =>
  interpolate(
    v,
    pontos.map((p) => p[0]),
    pontos.map((p) => p[1]),
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

const inicioCartela = q("cartela");
const VOL_FABRICA = envelope([
  [0, BAIXO],
  [q("g2") - 6, BAIXO],
  [q("g2"), VOZ_LONGE],
  [q("vinheta") - 2, VOZ_LONGE],
  [q("vinheta") + 8, ALTO],
  [q("f1a") - 14, ALTO],
  [q("f1a") - 2, BAIXO],
  [inicioCartela - 2, BAIXO],
  [inicioCartela + 30, 0],
]);
const VOL_SIMPLI = (() => {
  const o = inicioCartela;
  const fim = q("fim");
  return envelope([
    [0, 0],
    [12, ALTO],
    [q("s1a") - o - 14, ALTO],
    [q("s1a") - o - 2, BAIXO],
    [q("s3a") - o - 6, BAIXO],
    [q("s3a") - o, VOZ_LONGE],
    [fimDe("s3b") - o, VOZ_LONGE],
    [fimDe("s3b") - o + 6, BAIXO],
    [fim - o - 2, BAIXO],
    [fim - o + 10, ALTO],
    [DURACAO - o - 40, ALTO],
    [DURACAO - o, 0],
  ]);
})();

// ---------- elementos marcados no tempo da fala
type El = { de: number; ate: number; el: React.ReactNode };
const ate = (de: number, dur: number) => de + dur;

const ELEMENTOS = (): El[] => {
  const els: El[] = [];
  const add = (de: number, fim: number, el: React.ReactNode) => els.push({ de, ate: fim, el });

  // gancho 1: imagens rápidas da fábrica sob a voz do Vitor
  const g1 = bloco("g1");
  [245, 305, 515].forEach((s, i) => add(g1.ini + i * 50, g1.ini + (i + 1) * 50, <Apoio s={s} dur={50} />));
  [1, 2, 3].forEach((i) => add(g1.ini + i * 50, g1.ini + i * 50 + 8, <Clarao dur={8} />));
  add(g1.ini, fimDe("g1"), <Gancho topo="SE CONTINUASSE COM O" riscada="MESMO PROCESSO" destaque="NÃO ENTREGARIA" fim="O QUE ENTREGA HOJE" emRiscada={q("g1", 629.9) - g1.ini} emDestaque={q("g1", 631.7) - g1.ini} emFim={q("g1", 632.9) - g1.ini} tema="sb" dur={g1.dur} />);
  const g2 = bloco("g2");
  add(g2.ini, g2.ini + 8, <Clarao dur={8} />);
  add(g2.ini, fimDe("g2"), <Gancho topo="A IA FAZ O PASSE · VOCÊS SÃO OS" destaque="ARTILHEIROS" emDestaque={q("g2", 288.7) - g2.ini} tema="simpli" dur={g2.dur} />);

  // capítulos e etapas do processo
  for (const [parte, titulo, tema, de, fim, etapa] of CAPITULOS) {
    add(q(de), fimDe(fim), <Capitulo parte={parte} titulo={titulo} tema={tema} dur={fimDe(fim) - q(de)} />);
    add(q(de), q(de) + 8, <Clarao dur={8} />);
    if (etapa !== undefined) add(q(de), fimDe(fim), <Processo ativa={etapa} dur={fimDe(fim) - q(de)} />);
  }

  // tarjas
  add(q("f1a") + 20, q("f1a") + 170, <Tarja nome="Vitor Pires" cargo="Sócio Diretor" empresa="SB Plast" tema="sb" dur={150} />);
  add(q("f6a") + 6, q("f6a") + 116, <Tarja nome="Alexandre Guimas" cargo="Fundador" empresa="Simplí" tema="simpli" dur={110} />);
  add(q("s1a") + 10, q("s1a") + 140, <Tarja nome="Alexandre Guimas" cargo="Fundador" empresa="Simplí" tema="simpli" dur={130} />);
  add(q("s3a") + 10, q("s3a") + 150, <Tarja nome="Vitor Pires" cargo="Sócio Diretor" empresa="SB Plast" tema="sb" dur={140} />);
  add(q("s6a") + 10, q("s6a") + 140, <Tarja nome="Caio" cargo="Fundador · Tecnologia" empresa="Simplí" tema="simpli" dur={130} />);

  // números
  const n33 = q("f6a", 328.0);
  add(n33, ate(n33, 105), <Numero valor={33} legenda="ANOS DE SB PLAST" antes="DESDE 1992" tema="sb" dur={105} />);
  const n100 = q("f9b", 644.9);
  add(n100, fimDe("f9b"), <Numero valor={100} sufixo="%" legenda="DA FÁBRICA COM ENERGIA SOLAR" tema="sb" dur={fimDe("f9b") - n100} />);
  const n800 = q("s7a", 2172.5);
  add(n800, fimDe("s7a"), <Numero valor={800} prefixo="R$ " sufixo=" MIL" antes="78 ORÇAMENTOS" legenda="EM VALOR NO SISTEMA" tema="simpli" dur={fimDe("s7a") - n800} />);

  // frases (linha 2 entra quando a palavra é dita)
  const frase = (id: string, de: number, em2: number, l1: string, l2: string, tema: Tema, fim?: number) => {
    const a = q(id, de);
    const b = fim ?? fimDe(id);
    add(a, b, <Frase l1={l1} l2={l2} em2={q(id, em2) - a} tema={tema} dur={b - a} />);
  };
  frase("f1b", 24.9, 28.9, "DERRETIDAS, SOPRADAS…", "SAI O ROLO PRONTO", "sb");
  frase("f4", 208.6, 212.1, "IMPRESSÃO COM", "TINTA BASE D'ÁGUA", "sb");
  frase("f6b", 344.0, 346.6, "A TINTA SECAVA COM UM", "VENTILADOR DE CASA", "sb");
  frase("f6c", 382.6, 385.3, "PRODUTIVIDADE", "6 A 8 VEZES MAIOR", "sb");
  frase("f8b", 462.3, 466.8, "TINTA SEM METAIS PESADOS", "ATÓXICA", "sb");
  frase("f8c", 479.6, 482.1, "A QUALIDADE DO ALIMENTO", "VAI PARA TUDO", "sb");
  frase("f7", 545.7, 550.0, "O ROBÔ VAZA", "DUAS AO MESMO TEMPO", "sb");
  frase("s1b", 94.0, 99.0, "A IDEIA DA SIMPLÍ É", "SIMPLIFICAR O DIA A DIA", "simpli");
  frase("s2b", 192.2, 197.0, "A IA FAZ O FILTRO", "E PASSA PARA VOCÊS", "simpli");
  frase("s5b", 480.2, 494.4, "388 CLIENTES EM MUDANÇA DE FASE", "71 COMPRARAM", "simpli");
  frase("s7d", 2298.0, 2304.9, "NÃO ESPERO O CLIENTE LIGAR", "ME ANTECIPO", "simpli");
  frase("s8", 2513.3, 2515.8, "QUEM FECHA A VENDA?", "SÃO VOCÊS", "simpli");
  frase("s9a", 4357.0, 4361.5, "A IA", "NÃO INVENTA NADA", "simpli");
  frase("s9b", 4366.3, 4370.6, "PREÇO", "É COM VOCÊS", "simpli");

  // legendas da voz distante (Vitor sentado no treinamento)
  for (const [id, linhas] of Object.entries(LEGENDAS)) {
    linhas.forEach((l, i) => {
      const de = q(id, l.s);
      const fim = i < linhas.length - 1 ? q(id, linhas[i + 1].s) : fimDe(id);
      add(de, fim, <Legenda texto={l.texto} />);
    });
  }

  // telas: painel "Aguardando humano" e alerta de orçamento no celular
  add(q("s6a", 806.5), fimDe("s6b"), (
    <AbsoluteFill style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", paddingRight: 110 }}>
      <CardAguardando de={0} />
    </AbsoluteFill>
  ));
  add(q("s7b", 2217.5), fimDe("s7c"), (
    <AbsoluteFill style={{ display: "flex", alignItems: "flex-end", justifyContent: "flex-start", padding: "190px 100px" }}>
      <Notificacao de={0} titulo="Orçamento sem fechamento há 1 dia" texto="Ligue para o cliente para fechar a venda." hora="agora" />
    </AbsoluteFill>
  ));
  return els;
};

export const ApresentacaoSBPlast: React.FC = () => {
  const els = ELEMENTOS();
  return (
    <AbsoluteFill style={{ background: "black" }}>
      {BLOCOS.map((bl) => (
        <Sequence key={bl.id} from={bl.ini} durationInFrames={bl.dur} premountFor={30}>
          {bl.f ? (
            <Clipe bl={bl} />
          ) : bl.tipo === "vinheta" ? (
            <Vinheta dur={bl.dur} />
          ) : bl.tipo === "cartela" ? (
            <Cartela etiqueta="PARTE 2 · O TREINAMENTO" l1="DO CHÃO DE FÁBRICA" l2="AO COMERCIAL" sub="O time da SB Plast conhece o Simplí CRM" tema="simpli" dur={bl.dur} />
          ) : (
            <Encerramento dur={bl.dur} />
          )}
        </Sequence>
      ))}
      {els.map((e, i) => (
        <Sequence key={i} from={e.de} durationInFrames={Math.max(1, e.ate - e.de)} premountFor={30}>
          {e.el}
        </Sequence>
      ))}
      <Audio src={staticFile("midia/trilhas/fabrica.mp3")} volume={VOL_FABRICA} />
      <Sequence from={inicioCartela}>
        <Audio src={staticFile("midia/trilhas/simpli.mp3")} volume={VOL_SIMPLI} />
      </Sequence>
    </AbsoluteFill>
  );
};
export { DURACAO };
