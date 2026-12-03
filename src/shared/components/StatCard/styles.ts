import { tv, type VariantProps } from 'tailwind-variants';

// Use alturas de linha em px: no NativeWind 1rem = 14px, então `leading-*` da escala
// fica menor que a fonte e corta o texto.
export const statCardStyles = tv({
  slots: {
    container: 'min-w-[104px] rounded-2xl border border-gray-300 bg-white p-4',
    header: 'flex-row items-center gap-2',
    label: 'leading-[24px] tracking-[-0.16px]',
    value: 'tracking-[-0.32px]',
    descriptionRow: 'flex-row items-center gap-2',
    badge: 'rounded-full bg-forestGreen-100 px-2 py-0.5',
    badgeLabel: 'leading-[16px] text-forestGreen-600',
  },
  variants: {
    layout: {
      // Rótulo acima do valor, como no design dos cards de rebanho.
      stacked: { container: 'gap-4' },
      // Valor e rótulo na mesma linha: card mais baixo, para listas verticais.
      inline: { container: 'gap-1' },
    },
    pressable: {
      true: { container: 'active:opacity-70' },
      false: {},
    },
  },
  defaultVariants: {
    layout: 'stacked',
    pressable: false,
  },
});

export type StatCardVariants = VariantProps<typeof statCardStyles>;
