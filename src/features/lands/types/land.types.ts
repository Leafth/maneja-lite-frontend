export type LandStatus = 'DISPONIVEL' | 'OCUPADO' | 'EM_DESCANSO';
export interface Land {
  id: string;
  nome: string;
  periodoDescanso: number;
  status: LandStatus;
  disponivelEm: string | null;
}
export interface LandPayload {
  nome: string;
  periodoDescanso: number;
}
export interface LandOccupation {
  grupo: { nome: string };
}
