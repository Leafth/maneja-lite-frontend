import type { ComponentProps } from 'react';

import { AppText } from './AppText';

type SectionTitleProps = Omit<ComponentProps<typeof AppText>, 'size' | 'weight'>;

/** Título de seção em caixa alta (token "caption" do design). */
export function SectionTitle({ className, ...props }: SectionTitleProps) {
  return (
    <AppText
      weight='medium'
      accessibilityRole='header'
      className={`uppercase tracking-[1.28px] ${className ?? ''}`}
      {...props}
    />
  );
}
