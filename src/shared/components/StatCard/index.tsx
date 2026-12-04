import { Pressable, View } from 'react-native';

import { AppText, type AppTextVariants } from '../AppText';
import { statCardStyles, type StatCardVariants } from './styles';

const numberFormatter = new Intl.NumberFormat('pt-BR');

export interface IStatCardProps {
  label: string;
  value: number;
  caption?: string;
  /** Detalhe complementar em texto menor, até duas linhas. */
  description?: string;
  /** Selo em destaque ao lado da descrição, ex.: "+2" para itens não listados. */
  descriptionBadge?: {
    label: string;
    /** Texto lido pelo leitor de tela, ex.: "e mais 2 terrenos". */
    accessibilityLabel: string;
  };
  /** Cor do valor: `default` para totais, `success`/`warning`/`heading` para status. */
  tone?: Extract<AppTextVariants['color'], 'default' | 'heading' | 'success' | 'warning'>;
  /** `inline` coloca valor e rótulo na mesma linha. Padrão: `stacked`. */
  layout?: StatCardVariants['layout'];
  className?: string;
  onPress?: () => void;
  /** Descreve o destino ao tocar, ex.: "Abre o módulo Rebanho". */
  accessibilityHint?: string;
}

export function StatCard({
  label,
  value,
  caption,
  description,
  descriptionBadge,
  tone = 'default',
  layout = 'stacked',
  className,
  onPress,
  accessibilityHint,
}: IStatCardProps) {
  const styles = statCardStyles({ pressable: !!onPress, layout });
  const formattedValue = numberFormatter.format(value);

  const labelText = (
    <AppText weight='semiBold' color='subtle' className={styles.label()} numberOfLines={1}>
      {label}
    </AppText>
  );

  const valueText = (
    <AppText size='3xl' weight='semiBold' color={tone} className={styles.value()}>
      {formattedValue}
    </AppText>
  );

  const content = (
    <>
      {layout === 'inline' ? (
        <View className={styles.header()}>
          {valueText}
          {labelText}
        </View>
      ) : (
        <>
          {labelText}
          {valueText}
        </>
      )}
      {caption && (
        <AppText weight='semiBold' color='subtle' className={styles.label()} numberOfLines={1}>
          {caption}
        </AppText>
      )}
      {description &&
        (descriptionBadge ? (
          <View className={styles.descriptionRow()}>
            <AppText size='sm' color='muted' numberOfLines={1} className='shrink'>
              {description}
            </AppText>
            <View className={styles.badge()}>
              <AppText size='xs' weight='semiBold' className={styles.badgeLabel()}>
                {descriptionBadge.label}
              </AppText>
            </View>
          </View>
        ) : (
          <AppText size='sm' color='muted' numberOfLines={2}>
            {description}
          </AppText>
        ))}
    </>
  );

  const accessibilityLabel = [
    label,
    formattedValue,
    caption,
    description,
    descriptionBadge?.accessibilityLabel,
  ]
    .filter(Boolean)
    .join(', ');

  if (!onPress) {
    return (
      <View
        className={styles.container({ className })}
        accessible
        accessibilityLabel={accessibilityLabel}
      >
        {content}
      </View>
    );
  }

  return (
    <Pressable
      className={styles.container({ className })}
      onPress={onPress}
      accessibilityRole='button'
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
    >
      {content}
    </Pressable>
  );
}
