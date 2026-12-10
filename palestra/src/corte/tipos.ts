// Dados de um corte 9:16 da palestra (tempos em segundos do ORIGINAL).
export type DadosCorte = {
  id: string;
  arquivo: string;
  trechos: [number, number][];
  musica: [string, number];
  gancho: {
    topo: string;
    riscada: string;
    destaque: string;
    fim: string;
    emTopo: number;
    emRiscada: number;
    emDestaque: number;
    emFim: number;
  };
  titulo: { etiqueta: string; linha1: string; linha2: string };
  palavras: { l1: string; l2: string; em1: number; em2: number; t1: number; t2: number }[];
  punch: [number, number][];
  chamada: string;
  capa: { etiqueta: string; topo: string; riscada: string; destaque: string; fim: string; foto?: number; foco?: { x: number; y: number; zoom: number } };
};
