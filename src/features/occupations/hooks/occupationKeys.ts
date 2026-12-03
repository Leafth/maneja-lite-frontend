export const occupationKeys = {
  all: ['occupations'] as const,

  details: () => [...occupationKeys.all, 'detail'] as const,

  detail: (id: string) => [...occupationKeys.details(), id] as const,

  groups: () => [...occupationKeys.all, 'groups'] as const,

  currentByGroup: (groupId: string) => [...occupationKeys.groups(), groupId, 'current'] as const,

  historyByGroup: (groupId: string) => [...occupationKeys.groups(), groupId, 'history'] as const,

  lands: () => [...occupationKeys.all, 'lands'] as const,

  currentByLand: (landId: string) => [...occupationKeys.lands(), landId, 'current'] as const,

  historyByLand: (landId: string) => [...occupationKeys.lands(), landId, 'history'] as const,
};
