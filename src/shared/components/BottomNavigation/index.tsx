import type { BottomTabBarProps } from 'expo-router/tabs';
import { House, Mountain } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Keyboard, Platform, TouchableOpacity, View } from 'react-native';

import { CowIcon } from '@/assets/icons/CowIcon';
import { AppText } from '@/shared/components/AppText';

import { bottomNavigationStyles } from './styles';

// Adaptado de Leafth/maneja-frontend, develop, BottomNavigation.
// `route` corresponde ao nome da aba em src/app/(privado)/(tabs).
const ITEMS = [
  { route: 'dashboard', label: 'Início', icon: House },
  { route: 'grupos', label: 'Rebanho', icon: CowIcon },
  { route: 'terrenos', label: 'Terrenos', icon: Mountain },
] as const;

const ACTIVE_COLOR = '#1B4332';
const INACTIVE_COLOR = '#737373';

function useKeyboardVisible() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setVisible(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setVisible(false));

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return visible;
}

export function BottomNavigation({ state, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const styles = bottomNavigationStyles();
  const isKeyboardVisible = useKeyboardVisible();

  // No Android (adjustResize) a barra subiria junto com o teclado.
  if (Platform.OS === 'android' && isKeyboardVisible) {
    return null;
  }

  const focusedRouteName = state.routes[state.index]?.name;

  return (
    <View className={styles.container()} style={{ paddingBottom: insets.bottom }} role='tablist'>
      <View className={styles.items()}>
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const route = state.routes.find((r) => r.name === item.route);

          if (!route) return null;

          const isActive = route.name === focusedRouteName;

          function handlePress() {
            if (!route) return;

            // Emitir o evento permite que a pilha da aba volte ao topo ao tocar na aba ativa.
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isActive && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          }

          function handleLongPress() {
            if (!route) return;
            emitter.emit({ type: 'tabLongPress', target: route.key });
          }

          return (
            <TouchableOpacity
              key={item.label}
              activeOpacity={0.7}
              className={styles.item()}
              onPress={handlePress}
              onLongPress={handleLongPress}
              accessibilityRole='tab'
              accessibilityLabel={item.label}
              accessibilityState={{ selected: isActive }}
            >
              <Icon
                size={24}
                strokeWidth={item.route === 'grupos' ? 1.4 : isActive ? 2.2 : 1.5}
                color={isActive ? ACTIVE_COLOR : INACTIVE_COLOR}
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
