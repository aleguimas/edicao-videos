import type React from "react";
import type { Vozes } from "../ana/voz";
import vozes from "../voz-prospeccao.json";
import { type Entrada, Montagem, montarRoteiro } from "../verbas/Montagem";
import * as C from "./Cenas";

// Vídeo do módulo de Prospecção do Simplí CRM (16:9, YouTube), apresentado pela Ana.
// Falas em scripts/falas-prospeccao.json; plano em simpli-crm/prospecção/plano-video-prospeccao.md.
const TELAS = {
  "abertura-1": C.Abertura1,
  "abertura-2": C.Abertura2,
  "visao-1": C.Visao1,
  "visao-2": C.Visao2,
  "visao-3": C.Visao3,
  "cap1-1": C.Cap11,
  "cap1-2": C.Cap12,
  "cap1-3": C.Cap13,
  "cap1-4": C.Cap14,
  "cap2-1": C.Cap21,
  "cap2-2": C.Cap22,
  "cap2-3": C.Cap23,
  "cap2-4": C.Cap24,
  "cap2-5": C.Cap25,
  "cap2-6": C.Cap26,
  "cap2-7": C.Cap27,
  "cap2-8": C.Cap28,
  "cap3-1": C.Cap31,
  "cap3-2": C.Cap32,
  "cap4-1": C.Cap41,
  "cap4-2": C.Cap42,
  "cap4-3": C.Cap43,
  "cap5-1": C.Cap51,
  "cap5-2": C.Cap52,
  "cap6-1": C.Cap61,
  "cap6-2": C.Cap62,
  "cap6-3": C.Cap63,
  "cap6-4": C.Cap64,
  "cap7-1": C.Cap71,
  "cap7-2": C.Cap72,
  "fechamento-1": C.Fim1,
  "fechamento-2": C.Fim2,
};
// a Ana aparece grande na apresentação e no fim; na abertura ela ainda não entrou
const SEM_PIP: Record<string, readonly [number, number]> = {
  "abertura-1": [0, 0],
  "abertura-2": [860, 0],
  "fechamento-2": [860, 0],
};

const ORDEM: Entrada[] = [
  "abertura-1", "abertura-2", "visao-1", "visao-2", "visao-3",
  { cap: 1, titulo: "CADASTRE O SITE E INSTALE O SCRIPT" },
  "cap1-1", "cap1-2", "cap1-3", "cap1-4",
  { cap: 2, titulo: "CRIE O POPUP" },
  "cap2-1", "cap2-2", "cap2-3", "cap2-4", "cap2-5", "cap2-6", "cap2-7", "cap2-8",
  { cap: 3, titulo: "TESTE ANTES DE DIVULGAR" },
  "cap3-1", "cap3-2",
  { cap: 4, titulo: "FORMULÁRIOS CRIADOS E DETECTADOS" },
  "cap4-1", "cap4-2", "cap4-3",
  { cap: 5, titulo: "PARA ONDE VAI O LEAD" },
  "cap5-1", "cap5-2",
  { cap: 6, titulo: "MÉTRICAS E META DO MÊS" },
  "cap6-1", "cap6-2", "cap6-3", "cap6-4",
  { cap: 7, titulo: "SDR: OS LEADS QUE A ANA ATENDE" },
  "cap7-1", "cap7-2",
  { cap: 0, titulo: "" },
  "fechamento-1", ["fechamento-2", 60],
];
const COMPLETO = montarRoteiro(vozes as unknown as Vozes, ORDEM);
export const DURACAO_PROSPECCAO = COMPLETO.duracao;
export const ProspeccaoCrm: React.FC = () => <Montagem itens={COMPLETO.itens} duracao={COMPLETO.duracao} telas={TELAS} pastaVoz="voz/prospeccao" semPip={SEM_PIP} />;
