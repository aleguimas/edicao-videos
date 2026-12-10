import { Audio } from "@remotion/media";
import type React from "react";
import { useMemo } from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CAMERA_PALESTRA } from "./camera/camera-palestra";
import { CameraVirtual } from "./componentes/CameraVirtual";
import { Assinatura, Capitulo, Fala, Tarja } from "./componentes/Elementos";
import { PainelComparativo, PainelLista, PainelNumeros } from "./componentes/Painel";
import { Abertura, Encerramento } from "./componentes/Vinhetas";
import { criarPlanos } from "./dados/planos";
import { J, JANELAS_EDITADAS } from "./dados/roteiro";
import { DURACAO_PALESTRA, EMENDAS, t, TRECHOS } from "./dados/trechos";
import "./marca/fonte";

// Palestra completa "IA nos negócios: como estruturar um CRM poderoso" (StarTAX day, 05/12/2026)
// para o YouTube, 16:9. Todos os tempos abaixo estão em segundos do vídeo ORIGINAL
// (20261205_153916.mp4), iguais aos da transcrição; t() converte para a palestra editada.

export const ABERTURA = 7; // s
export const ENCERRAMENTO = 9; // s
const SOBREPOSICAO = 0.4; // s de fusão entre a palestra e o encerramento
export const DURACAO_TOTAL = ABERTURA + DURACAO_PALESTRA + ENCERRAMENTO - SOBREPOSICAO;

// palavras de impacto: a câmera dá um "soco" de zoom no instante em que são ditas
const PUNCHES: [number, number][] = [
  [704.16, 0.14], // rasgou
  [706.42, 0.08], // fato
  [844.38, 0.12], // bando
  [1048.4, 0.12], // toma
  [1240.38, 0.1], // primeira impressão
  [1525.92, 0.12], // saiu
  [1844.54, 0.1], // cinco vezes
  [1874.46, 0.1], // acontece todo dia
  [2255.88, 0.14], // humanos robotizados
  [2324.96, 0.12], // existe a gente
  [2368.84, 0.1], // gestor de pessoas
  [2701.76, 0.12], // 20 mil
  [2789.58, 0.1], // cafezinho
  [3077.76, 0.1], // integrado
  [3320.58, 0.14], // lembra do cliente
  [3332.66, 0.1], // encanta
];

const Desvanece: React.FC<{ readonly entra?: number; readonly sai?: number; readonly children: React.ReactNode }> = ({ entra = 0, sai = 0, children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const op = Math.min(
    entra ? interpolate(frame, [0, entra * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1,
    sai ? interpolate(frame, [durationInFrames - sai * fps, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1,
  );
  return <AbsoluteFill style={{ opacity: op }}>{children}</AbsoluteFill>;
};

export const Palestra: React.FC = () => {
  const { fps } = useVideoConfig();
  // frame da palestra editada em que acontece um instante do original, e duração entre dois instantes
  const F = (original: number) => Math.round(t(original) * fps);
  const D = (a: number, b: number) => Math.max(1, F(b) - F(a));
  const janela = (j: readonly [number, number]) => ({ from: F(j[0]), durationInFrames: D(j[0], j[1]), premountFor: fps });
  const planos = useMemo(() => criarPlanos(DURACAO_PALESTRA, EMENDAS, JANELAS_EDITADAS), []);
  const inicioPalestra = ABERTURA * fps;
  const inicioEncerramento = Math.round((ABERTURA + DURACAO_PALESTRA - SOBREPOSICAO) * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0B0C" }}>
      {/* ---------- PALESTRA ---------- */}
      <Sequence from={inicioPalestra} durationInFrames={Math.round(DURACAO_PALESTRA * fps)} premountFor={fps} name="Palestra">
        <CameraVirtual
          arquivo="video/palestra.mp4"
          trechos={TRECHOS}
          camera={CAMERA_PALESTRA}
          zoom={planos.zoom}
          alvoX={planos.alvoX}
          punches={PUNCHES.map(([s, f]) => [t(s), f] as const)}
        />
        <Assinatura />

        {/* ---------- Capítulos ---------- */}
        <Capitulo from={F(330.7)} durationInFrames={D(330.7, 644.5)} premountFor={fps} numero="01" titulo="O ouro está nos dados" />
        <Capitulo from={F(644.5)} durationInFrames={D(644.5, 1056)} premountFor={fps} numero="02" titulo="O abismo da IA" />
        <Capitulo from={F(1056)} durationInFrames={D(1056, 1300)} premountFor={fps} numero="03" titulo="A paciência acabou" />
        <Capitulo from={F(1300)} durationInFrames={D(1300, 1480)} premountFor={fps} numero="04" titulo="Cuidar de quem já comprou" />
        <Capitulo from={F(1480)} durationInFrames={D(1480, 1645)} premountFor={fps} numero="05" titulo="Memória única" />
        <Capitulo from={F(1645)} durationInFrames={D(1645, 1802)} premountFor={fps} numero="06" titulo="A nova lei do SAC" />
        <Capitulo from={F(1802)} durationInFrames={D(1802, 2154)} premountFor={fps} numero="07" titulo="Os cinco pilares do CRM" />
        <Capitulo from={F(2154)} durationInFrames={D(2154, 2300)} premountFor={fps} numero="08" titulo="Chatbot responde, agente resolve" />
        <Capitulo from={F(2300)} durationInFrames={D(2300, 2465)} premountFor={fps} numero="09" titulo="Antes do agente, a gente" />
        <Capitulo from={F(2465)} durationInFrames={D(2465, 2490)} premountFor={fps} numero="10" titulo="A passagem de bastão" />
        <Capitulo from={F(2490)} durationInFrames={D(2490, 2824)} premountFor={fps} numero="11" titulo="Case Nava Barbearia" />
        <Capitulo from={F(2824)} durationInFrames={D(2824, 3130)} premountFor={fps} numero="12" titulo="Case Premocil" />
        <Capitulo from={F(3130)} durationInFrames={D(3130, 3250)} premountFor={fps} numero="13" titulo="Playbook de segunda-feira" />
        <Capitulo from={F(3250)} durationInFrames={D(3250, 3341.4)} premountFor={fps} numero="14" titulo="IA que lembra do cliente" />

        {/* ---------- Tarjas ---------- */}
        <Tarja from={F(370)} durationInFrames={D(370, 376)} premountFor={fps} nome="Alexandre Guimarães" cargo="Inovação · automação · agentes de IA" />
        <Tarja from={F(603.4)} durationInFrames={D(603.4, 610)} premountFor={fps} nome="Alexandre Guimarães" cargo="@aleguimas · +20 anos de gestão" />
        <Tarja from={F(2309)} durationInFrames={D(2309, 2315)} premountFor={fps} nome="Caio Camargo" cargo="VarejoCast" />
        <Tarja from={F(2496.4)} durationInFrames={D(2496.4, 2502.3)} premountFor={fps} nome="Nava Barbearia" cargo="Case · serviços" />
        <Tarja from={F(2834.3)} durationInFrames={D(2834.3, 2840.5)} premountFor={fps} nome="Grupo Premocil" cargo="Material de construção · Serra Talhada/PE" />

        {/* ---------- Falas estratégicas ---------- */}
        <Fala from={F(475)} durationInFrames={D(475, 486)} premountFor={fps} linha1="O ouro, o petróleo, está dentro do seu negócio:" linha2="os dados do seu cliente." atrasoLinha2={t(482.52) - t(475)} tamanho={84} />
        <Fala from={F(501.3)} durationInFrames={D(501.3, 514)} premountFor={fps} linha1="CRM, aportuguesado:" linha2="conhecendo realmente a moçada." atrasoLinha2={t(507.1) - t(501.3)} tamanho={84} />
        <Fala from={F(697.9)} durationInFrames={D(697.9, 707.2)} premountFor={fps} linha1="Trouxe o cliente e não atendeu?" linha2="Rasgou o seu dinheiro." atrasoLinha2={t(704.16) - t(697.9)} tamanho={92} />
        <Fala from={F(836.2)} durationInFrames={D(836.2, 848)} premountFor={fps} linha1="Base de dados," linha2="não bando de dados." atrasoLinha2={t(844.38) - t(836.2)} tamanho={96} />
        <Fala from={F(945.3)} durationInFrames={D(945.3, 953)} premountFor={fps} linha1="O humano tem que estar no processo." linha2="IA é uma ferramenta." atrasoLinha2={t(949.6) - t(945.3)} tamanho={92} />
        <Fala from={F(1018.5)} durationInFrames={D(1018.5, 1026)} premountFor={fps} linha1="A IA faz o papel" linha2="do SDR." atrasoLinha2={t(1019.3) - t(1018.5)} tamanho={96} />
        <Fala from={F(1043.4)} durationInFrames={D(1043.4, 1052)} premountFor={fps} linha1="Entrego tudo para o vendedor:" linha2="toma. Faz o gol." atrasoLinha2={t(1048.4) - t(1043.4)} tamanho={96} />
        <Fala from={F(1236.3)} durationInFrames={D(1236.3, 1246)} premountFor={fps} linha1="Você só tem uma chance de encantar:" linha2="a primeira impressão." atrasoLinha2={t(1240.38) - t(1236.3)} tamanho={92} />
        <Fala from={F(1519.6)} durationInFrames={D(1519.6, 1531)} premountFor={fps} linha1="30% do faturamento na mão da menina." linha2="Ela saiu e foi para o concorrente." atrasoLinha2={t(1525.92) - t(1519.6)} tamanho={80} />
        <Fala from={F(1842)} durationInFrames={D(1842, 1850)} premountFor={fps} linha1="O mesmo cliente" linha2="cadastrado cinco vezes." atrasoLinha2={t(1843.46) - t(1842)} tamanho={92} />
        <Fala from={F(1873.6)} durationInFrames={D(1873.6, 1876.3)} premountFor={fps} linha1="É raro," linha2="mas acontece todo dia." atrasoLinha2={t(1874.14) - t(1873.6)} tamanho={92} />
        <Fala from={F(2241.2)} durationInFrames={D(2241.2, 2262)} premountFor={fps} linha1="Por que colocar uma pessoa para fazer trabalho de robô?" linha2="Humanos robotizados." atrasoLinha2={t(2255.88) - t(2241.2)} tamanho={96} />
        <Fala from={F(2320.9)} durationInFrames={D(2320.9, 2332)} premountFor={fps} linha1="Antes de qualquer agente," linha2="existe a gente." atrasoLinha2={t(2324.96) - t(2320.9)} tamanho={104} />
        <Fala from={F(2366.7)} durationInFrames={D(2366.7, 2375)} premountFor={fps} linha1="Antes de especialista em IA," linha2="eu sou gestor de pessoas." atrasoLinha2={t(2368.52) - t(2366.7)} tamanho={92} />
        <Fala from={F(2622.3)} durationInFrames={D(2622.3, 2633)} premountFor={fps} linha1="Primeiro, trabalhe quem está em casa." linha2="Depois, tráfego pago." atrasoLinha2={t(2629.5) - t(2622.3)} tamanho={92} />
        <Fala from={F(2686)} durationInFrames={D(2686, 2706)} premountFor={fps} linha1="309 em risco · ticket de R$ 200 · 100 de volta" linha2="= R$ 20 mil." atrasoLinha2={t(2701.76) - t(2686)} tamanho={110} />
        <Fala from={F(2786.9)} durationInFrames={D(2786.9, 2795)} premountFor={fps} linha1="Você quer um cafezinho?" linha2="Só que o seu é descafeinado, né?" atrasoLinha2={t(2789.16) - t(2786.9)} tamanho={84} />
        <Fala from={F(3073.6)} durationInFrames={D(3073.6, 3084)} premountFor={fps} linha1="O teu funcionário tem que trabalhar no teu sistema." linha2="O CRM tem que trabalhar integrado." atrasoLinha2={t(3076.5) - t(3073.6)} tamanho={80} />
        <Fala from={F(3156)} durationInFrames={D(3156, 3173)} premountFor={fps} linha1="3 meses estruturando a base." linha2="Hoje, a IA cuida do estoque de 15 lojas." atrasoLinha2={t(3166.1) - t(3156)} tamanho={76} />
        <Fala from={F(3316.6)} durationInFrames={D(3316.6, 3327)} premountFor={fps} linha1="IA boa não é a que responde mais rápido." linha2="É a que lembra do cliente." atrasoLinha2={t(3319.4) - t(3316.6)} tamanho={100} />
        <Fala from={F(3330.7)} durationInFrames={D(3330.7, 3336)} premountFor={fps} linha1="Você, junto com a ferramenta," linha2="encanta o cliente." atrasoLinha2={t(3332.66) - t(3330.7)} tamanho={96} />

        {/* ---------- Slides em motion ---------- */}
        {/* Slide 3 · O abismo da IA */}
        <Sequence {...janela(J.abismo1)} name="Slide 3 · 69%">
          <PainelNumeros inicio={J.abismo1[0]} etiqueta="IA NOS NEGÓCIOS" titulo1="O abismo" titulo2="da IA" fonte="ZENDESK CX TRENDS 2026 · IPSOS CX 2026 · TWILIO 2026"
            itens={[
              { valor: 69, sufixo: "%", texto: "dos brasileiros ampliaram o uso de IA no último ano", nota: "MUNDO: 51%", em: 713.44 },
              { valor: 31, sufixo: "%", texto: "dizem que a IA melhorou a experiência de atendimento", em: 790.72 },
              { valor: 41, sufixo: "%", texto: "dizem que o humano recebe pouco ou nenhum histórico da IA", em: 914.74 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.abismo2)} name="Slide 3 · 31%">
          <PainelNumeros inicio={J.abismo2[0]} etiqueta="IA NOS NEGÓCIOS" titulo1="O abismo" titulo2="da IA" fonte="ZENDESK CX TRENDS 2026 · IPSOS CX 2026 · TWILIO 2026"
            itens={[
              { valor: 69, sufixo: "%", texto: "dos brasileiros ampliaram o uso de IA no último ano", nota: "MUNDO: 51%", em: 713.44 },
              { valor: 31, sufixo: "%", texto: "dizem que a IA melhorou a experiência de atendimento", em: 790.72 },
              { valor: 41, sufixo: "%", texto: "dizem que o humano recebe pouco ou nenhum histórico da IA", em: 914.74 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.abismo3)} name="Slide 3 · 41%">
          <PainelNumeros inicio={J.abismo3[0]} etiqueta="IA NOS NEGÓCIOS" titulo1="O abismo" titulo2="da IA" fonte="ZENDESK CX TRENDS 2026 · IPSOS CX 2026 · TWILIO 2026"
            conclusao="A falha não é do algoritmo. É de dados e de processo." conclusaoEm={931.3}
            itens={[
              { valor: 69, sufixo: "%", texto: "dos brasileiros ampliaram o uso de IA no último ano", nota: "MUNDO: 51%", em: 713.44 },
              { valor: 31, sufixo: "%", texto: "dizem que a IA melhorou a experiência de atendimento", em: 790.72 },
              { valor: 41, sufixo: "%", texto: "dizem que o humano recebe pouco ou nenhum histórico da IA", em: 914.74 },
            ]} />
        </Sequence>

        {/* Slide 4 · A paciência acabou */}
        <Sequence {...janela(J.paciencia1)} name="Slide 4 · 85%">
          <PainelNumeros inicio={J.paciencia1[0]} etiqueta="O CLIENTE DE 2026" titulo1="A paciência" titulo2="acabou" fonte="GENESYS, STATE OF CUSTOMER EXPERIENCE 2026"
            itens={[
              { valor: 85, sufixo: "%", texto: "já gastaram menos ou abandonaram uma marca depois de um atendimento ruim", em: 1064.32 },
              { valor: 21, sufixo: "%", texto: "saem depois de uma única experiência ruim, sem segunda chance", em: 1208.58 },
              { valor: 92, sufixo: "%", texto: "esperam uma experiência no nível da melhor que já tiveram", em: 1266.96 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.paciencia2)} name="Slide 4 · 21%">
          <PainelNumeros inicio={J.paciencia2[0]} etiqueta="O CLIENTE DE 2026" titulo1="A paciência" titulo2="acabou" fonte="GENESYS, STATE OF CUSTOMER EXPERIENCE 2026"
            itens={[
              { valor: 85, sufixo: "%", texto: "já gastaram menos ou abandonaram uma marca depois de um atendimento ruim", em: 1064.32 },
              { valor: 21, sufixo: "%", texto: "saem depois de uma única experiência ruim, sem segunda chance", em: 1208.58 },
              { valor: 92, sufixo: "%", texto: "esperam uma experiência no nível da melhor que já tiveram", em: 1266.96 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.paciencia3)} name="Slide 4 · 92%">
          <PainelNumeros inicio={J.paciencia3[0]} etiqueta="O CLIENTE DE 2026" titulo1="A paciência" titulo2="acabou" fonte="GENESYS, STATE OF CUSTOMER EXPERIENCE 2026"
            itens={[
              { valor: 85, sufixo: "%", texto: "já gastaram menos ou abandonaram uma marca depois de um atendimento ruim", em: 1064.32 },
              { valor: 21, sufixo: "%", texto: "saem depois de uma única experiência ruim, sem segunda chance", em: 1208.58 },
              { valor: 92, sufixo: "%", texto: "esperam uma experiência no nível da melhor que já tiveram", em: 1266.96 },
            ]} />
        </Sequence>

        {/* Slide 5 · O custo de perder */}
        <Sequence {...janela(J.custo)} name="Slide 5 · 5 a 25x">
          <PainelNumeros inicio={J.custo[0]} etiqueta="O CUSTO DE PERDER" titulo1="Cuidar de quem já comprou é o negócio" titulo2="mais barato" tamanhoTitulo={54}
            fonte="BAIN & COMPANY, VIA PROPMARK"
            conclusao="Cliente que não voltou? Reative: “estamos sentindo sua falta”." conclusaoEm={1310}
            itens={[{ valor: 25, prefixo: "5 a ", sufixo: "x", texto: "é quanto pode custar conquistar um cliente novo em relação a reter um atual", em: 1306.38 }]} />
        </Sequence>

        {/* Slide 6 · Memória única */}
        <Sequence {...janela(J.memoria1)} name="Slide 6 · WhatsApp">
          <PainelLista inicio={J.memoria1[0]} etiqueta="OS DADOS" titulo1="Memória única ou" titulo2="lembranças soltas?" colunas={2}
            itens={[
              { titulo: "WhatsApp do vendedor", texto: "O histórico sai junto com ele", em: 1489.08 },
              { titulo: "Planilha", texto: "A que só uma pessoa entende", em: 1534.88 },
              { titulo: "ERP", texto: "Sabe a nota, não sabe o cliente", em: 1559.1 },
              { titulo: "Cabeça do atendente", texto: "O “ele já reclamou” que ninguém registrou", em: 1586.78 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.memoria2)} name="Slide 6 · Planilha">
          <PainelLista inicio={J.memoria2[0]} etiqueta="OS DADOS" titulo1="Memória única ou" titulo2="lembranças soltas?" colunas={2}
            itens={[
              { titulo: "WhatsApp do vendedor", texto: "O histórico sai junto com ele", em: 1489.08 },
              { titulo: "Planilha", texto: "A que só uma pessoa entende", em: 1534.88 },
              { titulo: "ERP", texto: "Sabe a nota, não sabe o cliente", em: 1559.1 },
              { titulo: "Cabeça do atendente", texto: "O “ele já reclamou” que ninguém registrou", em: 1586.78 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.memoria3)} name="Slide 6 · ERP">
          <PainelLista inicio={J.memoria3[0]} etiqueta="OS DADOS" titulo1="Memória única ou" titulo2="lembranças soltas?" colunas={2}
            itens={[
              { titulo: "WhatsApp do vendedor", texto: "O histórico sai junto com ele", em: 1489.08 },
              { titulo: "Planilha", texto: "A que só uma pessoa entende", em: 1534.88 },
              { titulo: "ERP", texto: "Sabe a nota, não sabe o cliente", em: 1559.1 },
              { titulo: "Cabeça do atendente", texto: "O “ele já reclamou” que ninguém registrou", em: 1586.78 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.memoria4)} name="Slide 6 · Cabeça do atendente">
          <PainelLista inicio={J.memoria4[0]} etiqueta="OS DADOS" titulo1="Memória única ou" titulo2="lembranças soltas?" colunas={2}
            conclusao="Sem memória única, a IA alucina e o cliente repete a história." conclusaoEm={1590}
            itens={[
              { titulo: "WhatsApp do vendedor", texto: "O histórico sai junto com ele", em: 1489.08 },
              { titulo: "Planilha", texto: "A que só uma pessoa entende", em: 1534.88 },
              { titulo: "ERP", texto: "Sabe a nota, não sabe o cliente", em: 1559.1 },
              { titulo: "Cabeça do atendente", texto: "O “ele já reclamou” que ninguém registrou", em: 1586.78 },
            ]} />
        </Sequence>

        {/* Slides 7 a 9 · A nova lei do SAC */}
        <Sequence {...janela(J.lei1)} name="Slide 7 · Decreto">
          <PainelLista inicio={J.lei1[0]} etiqueta="A NOVA LEI DO SAC" titulo1="Decreto 13.135/2026:" titulo2="já está valendo" tamanhoTitulo={56}
            fonte="DECRETO Nº 13.135/2026 (DOU 13/10/2026)"
            itens={[
              { marca: "9 OUT", titulo: "Assinado", texto: "Regulamenta o CDC para o SAC", em: 1657.7 },
              { marca: "13 OUT", titulo: "Publicado", texto: "Diário Oficial da União", em: 1659.2 },
              { marca: "2 NOV", titulo: "Em vigor", texto: "Sem regra de transição", em: 1660.02 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.lei2)} name="Slide 8 · Quem precisa cumprir">
          <PainelLista inicio={J.lei2[0]} etiqueta="A NOVA LEI DO SAC" titulo1="Quem precisa" titulo2="cumprir?"
            conclusao="O que o decreto define vira régua de mercado." conclusaoEm={1694.12}
            itens={[
              { titulo: "Regulados pelo Executivo federal", texto: "Fornecedores de produtos e serviços, conforme cada agência", em: 1668.88 },
              { titulo: "Serviços financeiros digitais", texto: "Pagamento e crédito supervisionados pelo Banco Central", em: 1675.88 },
              { titulo: "Varejo e serviços em geral", texto: "Fora do decreto, mas o Código de Defesa do Consumidor vale para todos", em: 1688.38 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.lei3)} name="Lei do SAC · atendimento">
          <PainelLista inicio={J.lei3[0]} etiqueta="A NOVA LEI DO SAC" titulo1="O que muda" titulo2="no atendimento"
            itens={[
              { marca: "8–19H", titulo: "Humano disponível", texto: "Atendimento com pessoa das 8h às 19h", em: 1710.66 },
              { marca: "20 S", titulo: "Resposta rápida", texto: "Atendimento em até 20 segundos", em: 1721.46 },
              { marca: "1, 2…", titulo: "Sem labirinto", texto: "Nada de “digite 1, digite 2” sem fim", em: 1725.94 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.lei4)} name="Slide 9 · A lei exige memória">
          <PainelLista inicio={J.lei4[0]} etiqueta="A NOVA LEI DO SAC · MEMÓRIA" titulo1="A lei exige" titulo2="memória do cliente" colunas={2}
            conclusao="Isso tem nome: CRM." conclusaoEm={1780.74}
            fonte="DECRETO 13.135/2026, ARTS. 5º, 7º, 18 E 19"
            itens={[
              { titulo: "Protocolo", texto: "Toda demanda tem número, acompanhável", em: 1771.7 },
              { titulo: "Histórico à vista", texto: "O atendente vê o que já foi tratado", em: 1772.1 },
              { titulo: "5 dias úteis · 6 meses", texto: "Histórico enviado ao cliente e guardado", em: 1772.5 },
              { titulo: "90 dias de registro", texto: "Gravações e mensagens do SAC guardadas", em: 1772.9 },
            ]} />
        </Sequence>

        {/* Slide 10 · Cinco pilares */}
        <Sequence {...janela(J.pilares1)} name="Slide 10 · Pilar 1">
          <PainelLista inicio={J.pilares1[0]} etiqueta="COMO ESTRUTURAR" titulo1="Cinco pilares de um" titulo2="CRM poderoso" tamanhoTitulo={56}
            itens={[
              { marca: "1", titulo: "Memória única", texto: "Um cadastro por cliente, com todo o histórico", em: 1805.76 },
              { marca: "2", titulo: "Classificação", texto: "Novo, VIP, em risco: o dado decide", em: 1877.68 },
              { marca: "3", titulo: "Ação", texto: "Tarefa e follow-up com dono e prazo", em: 1938.96 },
              { marca: "4", titulo: "IA com contexto", texto: "O agente atende usando a ficha do cliente", em: 1977.66 },
              { marca: "5", titulo: "Indicadores", texto: "Painel do gestor, sem planilha", em: 2105.78 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.pilares2)} name="Slide 10 · Pilar 2">
          <PainelLista inicio={J.pilares2[0]} etiqueta="COMO ESTRUTURAR" titulo1="Cinco pilares de um" titulo2="CRM poderoso" tamanhoTitulo={56}
            itens={[
              { marca: "1", titulo: "Memória única", texto: "Um cadastro por cliente, com todo o histórico", em: 1805.76 },
              { marca: "2", titulo: "Classificação", texto: "Novo, VIP, em risco: o dado decide", em: 1877.68 },
              { marca: "3", titulo: "Ação", texto: "Tarefa e follow-up com dono e prazo", em: 1938.96 },
              { marca: "4", titulo: "IA com contexto", texto: "O agente atende usando a ficha do cliente", em: 1977.66 },
              { marca: "5", titulo: "Indicadores", texto: "Painel do gestor, sem planilha", em: 2105.78 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.pilares3)} name="Slide 10 · Pilar 3">
          <PainelLista inicio={J.pilares3[0]} etiqueta="COMO ESTRUTURAR" titulo1="Cinco pilares de um" titulo2="CRM poderoso" tamanhoTitulo={56}
            itens={[
              { marca: "1", titulo: "Memória única", texto: "Um cadastro por cliente, com todo o histórico", em: 1805.76 },
              { marca: "2", titulo: "Classificação", texto: "Novo, VIP, em risco: o dado decide", em: 1877.68 },
              { marca: "3", titulo: "Ação", texto: "Tarefa e follow-up com dono e prazo", em: 1938.96 },
              { marca: "4", titulo: "IA com contexto", texto: "O agente atende usando a ficha do cliente", em: 1977.66 },
              { marca: "5", titulo: "Indicadores", texto: "Painel do gestor, sem planilha", em: 2105.78 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.pilares4)} name="Slide 10 · Pilar 4">
          <PainelLista inicio={J.pilares4[0]} etiqueta="COMO ESTRUTURAR" titulo1="Cinco pilares de um" titulo2="CRM poderoso" tamanhoTitulo={56}
            itens={[
              { marca: "1", titulo: "Memória única", texto: "Um cadastro por cliente, com todo o histórico", em: 1805.76 },
              { marca: "2", titulo: "Classificação", texto: "Novo, VIP, em risco: o dado decide", em: 1877.68 },
              { marca: "3", titulo: "Ação", texto: "Tarefa e follow-up com dono e prazo", em: 1938.96 },
              { marca: "4", titulo: "IA com contexto", texto: "O agente atende usando a ficha do cliente", em: 1977.66 },
              { marca: "5", titulo: "Indicadores", texto: "Painel do gestor, sem planilha", em: 2105.78 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.pilares5)} name="Slide 10 · Pilar 5">
          <PainelLista inicio={J.pilares5[0]} etiqueta="COMO ESTRUTURAR" titulo1="Cinco pilares de um" titulo2="CRM poderoso" tamanhoTitulo={56}
            conclusao="Sem o pilar 1, nenhum dos outros funciona." conclusaoEm={2115}
            itens={[
              { marca: "1", titulo: "Memória única", texto: "Um cadastro por cliente, com todo o histórico", em: 1805.76 },
              { marca: "2", titulo: "Classificação", texto: "Novo, VIP, em risco: o dado decide", em: 1877.68 },
              { marca: "3", titulo: "Ação", texto: "Tarefa e follow-up com dono e prazo", em: 1938.96 },
              { marca: "4", titulo: "IA com contexto", texto: "O agente atende usando a ficha do cliente", em: 1977.66 },
              { marca: "5", titulo: "Indicadores", texto: "Painel do gestor, sem planilha", em: 2105.78 },
            ]} />
        </Sequence>

        {/* Slide 11 · Chatbot × agente */}
        <Sequence {...janela(J.chatbot1)} name="Slide 11 · Chatbot × agente">
          <PainelComparativo inicio={J.chatbot1[0]} etiqueta="COMO ESTRUTURAR" titulo1="Chatbot responde." titulo2="Agente resolve." tamanhoTitulo={58}
            conclusao="Sem base limpa, não nasce agente. Nasce chatbot com opinião." conclusaoEm={2178}
            esquerda={{ titulo: "Chatbot de fluxo", em: 2158.2, itens: ["Segue menu e árvore de decisão", "Responde perguntas frequentes", "Não sabe quem é o cliente"] }}
            direita={{ titulo: "Agente de IA", em: 2161.2, itens: ["Entende o contexto da conversa", "Consulta histórico e sistemas", "Executa: 2ª via, agendamento, cadastro", "Sabe a hora de chamar o humano"] }} />
        </Sequence>
        <Sequence {...janela(J.chatbot2)} name="Slide 11 · Agente consulta a base">
          <PainelComparativo inicio={J.chatbot2[0]} etiqueta="COMO ESTRUTURAR" titulo1="Chatbot responde." titulo2="Agente resolve." tamanhoTitulo={58}
            conclusao="Sem base limpa, não nasce agente. Nasce chatbot com opinião."
            esquerda={{ titulo: "Chatbot de fluxo", em: 2158.2, itens: ["Segue menu e árvore de decisão", "Responde perguntas frequentes", "Não sabe quem é o cliente"] }}
            direita={{ titulo: "Agente de IA", em: 2161.2, itens: ["Entende o contexto da conversa", "Consulta histórico e sistemas", "Executa: 2ª via, agendamento, cadastro", "Sabe a hora de chamar o humano"] }} />
        </Sequence>

        {/* Slide 12 · Antes de qualquer agente, existe a gente */}
        <Sequence {...janela(J.gente)} name="Slide 12 · A gente">
          <PainelLista inicio={J.gente[0]} etiqueta="ANTES DA TECNOLOGIA" titulo1="Antes de qualquer agente, existe" titulo2="a gente." tamanhoTitulo={56}
            conclusao="Fazer o básico bem feito vem antes de qualquer IA." conclusaoEm={2422.46}
            fonte="CAIO CAMARGO, VAREJOCAST"
            itens={[
              { marca: "1", titulo: "A gente precisa treinar o time", em: 2396.76 },
              { marca: "2", titulo: "A gente precisa inovar o processo", em: 2401.92 },
              { marca: "3", titulo: "A gente precisa encantar o cliente", em: 2406.02 },
            ]} />
        </Sequence>

        {/* Slide 13 · Passagem de bastão */}
        <Sequence {...janela(J.bastao)} name="Slide 13 · Passagem de bastão">
          <PainelLista inicio={J.bastao[0]} etiqueta="O PONTO CRÍTICO" titulo1="A passagem" titulo2="de bastão"
            conclusao="41% dizem que o humano recebe pouco ou nenhum histórico da IA." conclusaoEm={2479}
            fonte="TWILIO, TENDÊNCIAS DE ENGAJAMENTO NO BRASIL 2026"
            itens={[
              { marca: "1", titulo: "Avisa que é IA", em: 2475.66 },
              { marca: "2", titulo: "Passa resumo e histórico", em: 2476.3 },
              { marca: "3", titulo: "O humano assume sem pedir de novo", em: 2476.9 },
            ]} />
        </Sequence>

        {/* Slides 14 a 17 · Case Nava */}
        <Sequence {...janela(J.nava1)} name="Slide 14 · 8.009 clientes">
          <PainelNumeros inicio={J.nava1[0]} etiqueta="CASE · NAVA BARBEARIA" titulo1="Quantos a Nava" titulo2="ainda atende?" fonte="SIMPLÍ CRM, BASE DA NAVA BARBEARIA (04/12/2026)"
            itens={[
              { valor: 8009, texto: "clientes cadastrados no CRM, das duas unidades", em: 2503.16 },
              { valor: 74, sufixo: "%", texto: "da base está inativa: 5.938 clientes", em: 2530.72 },
              { valor: 309, texto: "em risco: dá para agir hoje, antes de perder", em: 2584 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.nava2)} name="Slide 14 · 74% inativos">
          <PainelNumeros inicio={J.nava2[0]} etiqueta="CASE · NAVA BARBEARIA" titulo1="Quantos a Nava" titulo2="ainda atende?" fonte="SIMPLÍ CRM, BASE DA NAVA BARBEARIA (04/12/2026)"
            itens={[
              { valor: 8009, texto: "clientes cadastrados no CRM, das duas unidades", em: 2503.16 },
              { valor: 74, sufixo: "%", texto: "da base está inativa: 5.938 clientes", em: 2530.72 },
              { valor: 309, texto: "em risco: dá para agir hoje, antes de perder", em: 2584 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.nava3)} name="Slide 14 · 309 em risco">
          <PainelNumeros inicio={J.nava3[0]} etiqueta="CASE · NAVA BARBEARIA" titulo1="Quantos a Nava" titulo2="ainda atende?" fonte="SIMPLÍ CRM, BASE DA NAVA BARBEARIA (04/12/2026)"
            conclusao="Reativar custa R$ 0,35 por WhatsApp ou R$ 0,09 por SMS." conclusaoEm={2598}
            itens={[
              { valor: 8009, texto: "clientes cadastrados no CRM, das duas unidades", em: 2503.16 },
              { valor: 74, sufixo: "%", texto: "da base está inativa: 5.938 clientes", em: 2530.72 },
              { valor: 309, texto: "em risco: dá para agir hoje, antes de perder", em: 2584 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.classificacao)} name="Slide 15 · Classificação">
          <PainelNumeros inicio={J.classificacao[0]} etiqueta="CASE NAVA · CLASSIFICAÇÃO" titulo1="O dado decide" titulo2="quem é cada cliente" tamanhoTitulo={56} grade
            conclusao="Ninguém digita a classificação. Ela nasce do histórico." conclusaoEm={2673}
            itens={[
              { valor: 367, texto: "Novos", em: 2650.18 },
              { valor: 337, texto: "Ativos", em: 2651.78 },
              { valor: 831, texto: "Recorrentes", em: 2659.64 },
              { valor: 227, texto: "VIP", em: 2661 },
              { valor: 309, texto: "Em risco", em: 2668.68 },
              { valor: 5938, texto: "Inativos", em: 2670.72 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.ficha1)} name="Slide 16 · Ficha (1)">
          <PainelLista inicio={J.ficha1[0]} etiqueta="CASE NAVA · A FICHA DO CLIENTE" titulo1="A ficha que todo" titulo2="atendimento precisa" tamanhoTitulo={56}
            itens={[
              { titulo: "Quem é", texto: "Visitas no ano, atendimentos desde 2022 e ticket médio", em: 2720.5 },
              { titulo: "Pacote ativo", texto: "Falta 1 de 5 sessões: hora de oferecer um novo", em: 2730.62 },
              { titulo: "Ritmo de retorno", texto: "Volta a cada ~35 dias; o CRM prevê a próxima visita", em: 2755.1 },
              { titulo: "Preferências", texto: "Barbeiro, serviço, produto e bebida de costume", em: 2762.8 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.ficha2)} name="Slide 16 · Ficha (2)">
          <PainelLista inicio={J.ficha2[0]} etiqueta="CASE NAVA · A FICHA DO CLIENTE" titulo1="A ficha que todo" titulo2="atendimento precisa" tamanhoTitulo={56}
            itens={[
              { titulo: "Quem é", texto: "Visitas no ano, atendimentos desde 2022 e ticket médio", em: 2720.5 },
              { titulo: "Pacote ativo", texto: "Falta 1 de 5 sessões: hora de oferecer um novo", em: 2730.62 },
              { titulo: "Ritmo de retorno", texto: "Volta a cada ~35 dias; o CRM prevê a próxima visita", em: 2755.1 },
              { titulo: "Preferências", texto: "Barbeiro, serviço, produto e bebida de costume", em: 2762.8 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.whatsapp)} name="Slide 17 · WhatsApp">
          <PainelLista inicio={J.whatsapp[0]} etiqueta="CASE NAVA · IA COM CONTEXTO" titulo1="A mesma ficha atende" titulo2="no WhatsApp" colunas={2} tamanhoTitulo={56}
            conclusao="A lei exige memória. A Nava já tem." conclusaoEm={2818}
            itens={[
              { titulo: "Cliente conhecido", texto: "Retoma unidade, profissional e serviço", em: 2815.3 },
              { titulo: "Pacote com saldo", texto: "Avisa que a sessão sai do pacote", em: 2815.7 },
              { titulo: "Cliente novo", texto: "Boas-vindas e o nome uma vez só", em: 2816.1 },
              { titulo: "Apelido no WhatsApp", texto: "Confirma o nome antes de usar", em: 2816.5 },
            ]} />
        </Sequence>

        {/* Slides 18 a 21 · Case Premocil */}
        <Sequence {...janela(J.fases)} name="Slide 19 · Fases da obra">
          <PainelLista inicio={J.fases[0]} etiqueta="CASE PREMOCIL · CICLO DE VIDA DA OBRA" titulo1="O CRM lê a obra pelo que" titulo2="o cliente compra" colunas={2} tamanhoTitulo={52}
            conclusao="Comprou a fase 1? O CRM já sabe quando ele volta."
            itens={[
              { marca: "1", titulo: "Estrutura e vedação", texto: "próxima fase em 30–60 dias", em: 2864 },
              { marca: "2", titulo: "Cobertura", texto: "próxima fase em 15–30 dias", em: 2865 },
              { marca: "3", titulo: "Instalações", texto: "próxima fase em 30–45 dias", em: 2866 },
              { marca: "4", titulo: "Revestimentos", texto: "próxima fase em 20–45 dias", em: 2867 },
              { marca: "5", titulo: "Acabamento", texto: "próxima fase em 15–30 dias", em: 2868 },
              { marca: "6", titulo: "Pintura e decoração", texto: "fim da obra", em: 2869 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.acao1)} name="Slide 20 · Oportunidade">
          <PainelLista inicio={J.acao1[0]} etiqueta="CASE PREMOCIL · AÇÃO" titulo1="O vendedor já sabe" titulo2="o que atacar primeiro" tamanhoTitulo={56}
            itens={[
              { titulo: "Oportunidade", texto: "Cliente na janela para a próxima fase da obra: ligue e antecipe", em: 2905.22 },
              { titulo: "Risco", texto: "Deveria ter voltado e não voltou: obra “parada”", em: 2963.18 },
              { titulo: "Urgente", texto: "Orçamento aberto sem retorno: entra na esteira de follow-up", em: 3015.76 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.acao2)} name="Slide 20 · Risco">
          <PainelLista inicio={J.acao2[0]} etiqueta="CASE PREMOCIL · AÇÃO" titulo1="O vendedor já sabe" titulo2="o que atacar primeiro" tamanhoTitulo={56}
            itens={[
              { titulo: "Oportunidade", texto: "Cliente na janela para a próxima fase da obra: ligue e antecipe", em: 2905.22 },
              { titulo: "Risco", texto: "Deveria ter voltado e não voltou: obra “parada”", em: 2963.18 },
              { titulo: "Urgente", texto: "Orçamento aberto sem retorno: entra na esteira de follow-up", em: 3015.76 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.resultado1)} name="Slide 21 · Resultado (388)">
          <PainelNumeros inicio={J.resultado1[0]} etiqueta="CASE PREMOCIL · RESULTADO" titulo1="A obra parada" titulo2="que voltou"
            itens={[
              { valor: 388, texto: "clientes com a obra “parada” entregues aos vendedores", em: 2973.56 },
              { valor: 500, prefixo: "R$ ", sufixo: " mil", texto: "mais de meio milhão em faturamento", em: 2990.96 },
              { valor: 77, texto: "clientes ativados", em: 3126.48 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.acao3)} name="Slide 20 · Urgente (follow-up)">
          <PainelLista inicio={J.acao3[0]} etiqueta="CASE PREMOCIL · AÇÃO" titulo1="O vendedor já sabe" titulo2="o que atacar primeiro" tamanhoTitulo={56}
            conclusao="Follow-up com 1, 5, 15 e 30 dias. Para o vendedor, é comissão no bolso." conclusaoEm={3018.26}
            itens={[
              { titulo: "Oportunidade", texto: "Cliente na janela para a próxima fase da obra: ligue e antecipe", em: 2905.22 },
              { titulo: "Risco", texto: "Deveria ter voltado e não voltou: obra “parada”", em: 2963.18 },
              { titulo: "Urgente", texto: "Orçamento aberto sem retorno: entra na esteira de follow-up", em: 3015.76 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.resultado2)} name="Slide 21 · Resultado (77)">
          <PainelNumeros inicio={J.resultado2[0]} etiqueta="CASE PREMOCIL · RESULTADO" titulo1="A obra parada" titulo2="que voltou"
            itens={[
              { valor: 388, texto: "clientes com a obra “parada” entregues aos vendedores", em: 2973.56 },
              { valor: 500, prefixo: "R$ ", sufixo: " mil", texto: "mais de meio milhão em faturamento", em: 2990.96 },
              { valor: 77, texto: "clientes ativados", em: 3126.48 },
            ]} />
        </Sequence>

        {/* Slide 22 · Playbook */}
        <Sequence {...janela(J.playbook1)} name="Slide 22 · Una a memória">
          <PainelLista inicio={J.playbook1[0]} etiqueta="PLAYBOOK ÁGIL" titulo1="Para segunda-feira," titulo2="8h da manhã"
            itens={[
              { marca: "1", titulo: "Una a memória", texto: "WhatsApp, planilha e ERP em um só cadastro", em: 3139.7 },
              { marca: "2", titulo: "Classifique", texto: "Novo, ativo, em risco e inativo, pelo dado", em: 3187.5 },
              { marca: "3", titulo: "Dê contexto à IA", texto: "O agente atende com a ficha e passa o bastão", em: 3209.1 },
              { marca: "4", titulo: "Meça e escale", texto: "Medir, validar, ajustar. Escale o que provar.", em: 3226.82 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.playbook2)} name="Slide 22 · Classifique">
          <PainelLista inicio={J.playbook2[0]} etiqueta="PLAYBOOK ÁGIL" titulo1="Para segunda-feira," titulo2="8h da manhã"
            itens={[
              { marca: "1", titulo: "Una a memória", texto: "WhatsApp, planilha e ERP em um só cadastro", em: 3139.7 },
              { marca: "2", titulo: "Classifique", texto: "Novo, ativo, em risco e inativo, pelo dado", em: 3187.5 },
              { marca: "3", titulo: "Dê contexto à IA", texto: "O agente atende com a ficha e passa o bastão", em: 3209.1 },
              { marca: "4", titulo: "Meça e escale", texto: "Medir, validar, ajustar. Escale o que provar.", em: 3226.82 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.playbook3)} name="Slide 22 · Contexto">
          <PainelLista inicio={J.playbook3[0]} etiqueta="PLAYBOOK ÁGIL" titulo1="Para segunda-feira," titulo2="8h da manhã"
            itens={[
              { marca: "1", titulo: "Una a memória", texto: "WhatsApp, planilha e ERP em um só cadastro", em: 3139.7 },
              { marca: "2", titulo: "Classifique", texto: "Novo, ativo, em risco e inativo, pelo dado", em: 3187.5 },
              { marca: "3", titulo: "Dê contexto à IA", texto: "O agente atende com a ficha e passa o bastão", em: 3209.1 },
              { marca: "4", titulo: "Meça e escale", texto: "Medir, validar, ajustar. Escale o que provar.", em: 3226.82 },
            ]} />
        </Sequence>
        <Sequence {...janela(J.playbook4)} name="Slide 22 · Meça e escale">
          <PainelLista inicio={J.playbook4[0]} etiqueta="PLAYBOOK ÁGIL" titulo1="Para segunda-feira," titulo2="8h da manhã"
            itens={[
              { marca: "1", titulo: "Una a memória", texto: "WhatsApp, planilha e ERP em um só cadastro", em: 3139.7 },
              { marca: "2", titulo: "Classifique", texto: "Novo, ativo, em risco e inativo, pelo dado", em: 3187.5 },
              { marca: "3", titulo: "Dê contexto à IA", texto: "O agente atende com a ficha e passa o bastão", em: 3209.1 },
              { marca: "4", titulo: "Meça e escale", texto: "Medir, validar, ajustar. Escale o que provar.", em: 3226.82 },
            ]} />
        </Sequence>

        {/* Slide 23 · Simplí CRM */}
        <Sequence {...janela(J.simpli)} name="Slide 23 · Simplí CRM">
          <PainelLista inicio={J.simpli[0]} etiqueta="COMO A SIMPLÍ AJUDA" titulo1="Simplí CRM" titulo2="resolve isso" colunas={2}
            conclusao="Quer ver rodando na sua operação? Fale comigo: @aleguimas" conclusaoEm={3262.52}
            itens={[
              { titulo: "Funil Kanban", texto: "Customizável", em: 3254.88 },
              { titulo: "Atendimento com IA 24h", texto: "Treinada no seu negócio", em: 3255.2 },
              { titulo: "Follow-up automático", texto: "Gestão de leads", em: 3255.5 },
              { titulo: "WhatsApp", texto: "Com transbordo para humano", em: 3255.8 },
              { titulo: "Registro unificado", texto: "A memória única do cliente", em: 3256.1 },
              { titulo: "Integração com ERP", texto: "E dashboards para gestores", em: 3256.4 },
            ]} />
        </Sequence>
      </Sequence>

      {/* ---------- ABERTURA ---------- */}
      <Sequence from={0} durationInFrames={Math.round((ABERTURA + 0.6) * fps)} premountFor={fps} name="Abertura">
        <Desvanece sai={0.6}>
          <Abertura trimBefore={Math.round(1500 * fps)} />
        </Desvanece>
      </Sequence>
      <Audio
        src={staticFile("audio/trilha-abertura.wav")}
        durationInFrames={Math.round(ABERTURA * fps)}
        volume={(f) => interpolate(f, [0, 5.6 * fps, 6.85 * fps], [0.8, 0.8, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />

      {/* ---------- ENCERRAMENTO ---------- */}
      <Sequence from={inicioEncerramento} durationInFrames={Math.round(ENCERRAMENTO * fps)} premountFor={fps} name="Encerramento">
        <Desvanece entra={0.5}>
          <Encerramento />
        </Desvanece>
        <Audio
          src={staticFile("audio/trilha-encerramento.wav")}
          volume={(f) => interpolate(f, [0, 0.4 * fps], [0, 0.85], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
