export const groupKeys = {
  all: ['groups'] as const,
  detail: (id: string) => [...groupKeys.all, id] as const,
};
