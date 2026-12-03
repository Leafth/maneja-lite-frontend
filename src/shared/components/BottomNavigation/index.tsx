import { useRouter, type Href } from 'expo-router';
import { House, Mountain, Wheat } from 'lucide-react-native';
import { TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CowIcon } from '@/assets/icons/CowIcon';
import { AppText } from '@/shared/components/AppText';

import { bottomNavigationStyles } from './styles';

// Adaptado de Leafth/maneja-frontend, develop, BottomNavigation.
const ITEMS = [
  { key: 'home', label: 'Início', icon: House, href: '/(privado)/dashboard' },
  { key: 'herd', label: 'Rebanho', icon: CowIcon, href: '/(privado)/grupos' },
  { key: 'terrains', label: 'Terrenos', icon: Mountain, href: '/(privado)/terrenos' },
  { key: 'feeding', label: 'Alimentação', icon: Wheat, href: null },
] as const;

type ItemKey = (typeof ITEMS)[number]['key'];

export function BottomNavigation({ active = 'terrains' }: { active?: ItemKey }) {
  const { bottom } = useSafeAreaInsets();
  const styles = bottomNavigationStyles();
  const router = useRouter();

  return (
    <View className={styles.container()} style={{ paddingBottom: bottom }}>
      <View className={styles.items()}>
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;

          return (
            <TouchableOpacity
              key={item.key}
              activeOpacity={0.7}
              className={styles.item()}
              disabled={!item.href}
              onPress={() => {
                if (!isActive && item.href) router.navigate(item.href as Href);
              }}
              accessibilityRole='tab'
              accessibilityLabel={item.href ? item.label : 'Alimentação em breve'}
              accessibilityState={{ selected: isActive, disabled: !item.href }}
            >
              <Icon
                size={24}
                strokeWidth={item.key === 'herd' ? 1.4 : isActive ? 2.2 : 1.5}
                color={isActive ? '#1B4332' : '#737373'}
              />
              <AppText
                size='xs'
                weight={isActive ? 'medium' : 'regular'}
                color={isActive ? 'bottomNavigation' : 'muted'}
                align='center'
              >
                {item.label}
              </AppText>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
