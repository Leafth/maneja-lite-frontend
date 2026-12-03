import { useState } from 'react';
import { Pressable, View } from 'react-native';

import type { Group } from '@/features/groups/types';
import { AppText } from '@/shared/components';

interface GroupSelectorProps {
  groups: Group[];
  value: string | null;
  onChange: (groupId: string) => void;
}

export function GroupSelector({ groups, value, onChange }: GroupSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedGroup = groups.find((group) => group.id === value);

  function handleSelect(groupId: string) {
    onChange(groupId);
    setIsOpen(false);
  }

  return (
    <View className='gap-2'>
      <AppText weight='medium'>Grupo *</AppText>

      <Pressable
        accessibilityRole='button'
        accessibilityState={{ expanded: isOpen }}
        accessibilityLabel='Selecionar grupo'
        onPress={() => setIsOpen((previous) => !previous)}
        className='border-black/10 flex-row items-center justify-between gap-3 rounded-xl border bg-white p-4'
      >
        <View className='flex-1'>
          {selectedGroup ? (
            <AppText>
              {selectedGroup.nome} ({selectedGroup.quantidade} animais)
            </AppText>
          ) : (
            <AppText color='muted'>Selecione um grupo</AppText>
          )}
        </View>

        <AppText>{isOpen ? '⌃' : '⌄'}</AppText>
      </Pressable>

      {isOpen && (
        <View className='border-black/10 overflow-hidden rounded-xl border bg-white'>
          {groups.map((group) => {
            const isSelected = group.id === value;

            return (
              <Pressable
                key={group.id}
                accessibilityRole='button'
                accessibilityState={{ selected: isSelected }}
                onPress={() => handleSelect(group.id)}
                className={`border-black/5 gap-1 border-b p-4 ${
                  isSelected ? 'bg-black/5' : 'bg-white'
                }`}
              >
                <AppText weight='medium'>{group.nome}</AppText>

                <AppText color='muted'>{group.quantidade} animais</AppText>

                {isSelected && <AppText weight='medium'>Selecionado</AppText>}
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}
