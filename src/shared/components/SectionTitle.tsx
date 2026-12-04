import type { ComponentProps } from 'react';

import { AppText } from './AppText';

type SectionTitleProps = Omit<ComponentProps<typeof AppText>, 'size' | 'weight'>;

/** Título de seção em caixa alta, no mesmo estilo dos títulos dos módulos (ex.: "REBANHO"). */
export function SectionTitle({ className, ...props }: SectionTitleProps) {
  return (
    <AppText
      weight='medium'
      accessibilityRole='header'
      className={`uppercase ${className ?? ''}`}
      {...props}
    />
  );
}
