export interface Group {
  id: string;
  nome: string;
  quantidade: number;
  createdAt: string;
  updatedAt: string;
}

export interface GroupPayload {
  nome: string;
  quantidade: number;
}

export type UpdateGroupPayload = Partial<GroupPayload>;
