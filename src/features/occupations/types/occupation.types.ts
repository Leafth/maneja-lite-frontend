import type { Group } from '@/features/groups/types';
import type { Land } from '@/features/lands/types';

export interface Occupation {
  id: string;
  grupoId: string;
  terrenoId: string;
  dataEntrada: string;
  dataSaida: string | null;
  descansoAte: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OccupationPayload {
  grupoId: string;
  terrenoId: string;
}

export interface OccupationWithGroup extends Occupation {
  grupo: Group;
}

export interface OccupationWithLand extends Occupation {
  terreno: Land;
}

export interface OccupationDetails extends Occupation {
  grupo: Group;
  terreno: Land;
}
