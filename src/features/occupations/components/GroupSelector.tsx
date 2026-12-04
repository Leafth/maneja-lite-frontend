import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import type { Group } from '@/features/groups/types';
import { AppText, FormGroup } from '@/shared/components';
import colors from '@/styles/colors';

interface GroupSelectorProps {
  groups: Group[];
  value: string | null;
  onChange: (groupId: string) => void;
  error?: boolean;
}

export function GroupSelector({ groups, value, onChange, error }: GroupSelectorProps) {
  return (
    <FormGroup label='Grupo' required>
      <GroupSelectorField groups={groups} value={value} onChange={onChange} error={error} />
    </FormGroup>
  );
}

function GroupSelectorField({ groups, value, onChange, error }: GroupSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedGroup = groups.find((group) => group.id === value);

  function handleSelect(groupId: string) {
    onChange(groupId);
    setIsOpen(false);
  }

  return (
    <View className='gap-2'>
      <Pressable
        accessibilityRole='button'
        accessibilityLabel='Selecionar grupo'
        accessibilityState={{ expanded: isOpen }}
        onPress={() => setIsOpen((previous) => !previous)}
        className={`h-[52px] flex-row items-center justify-between gap-3 rounded-[10px] border bg-white px-[14px] ${
          error ? 'border-support-red' : isOpen ? 'border-gray-700' : 'border-gray-400'
        }`}
      >
        <View className='flex-1'>
          {selectedGroup ? (
            <AppText numberOfLines={1}>
              {selectedGroup.nome} ({selectedGroup.quantidade} animais)
            </AppText>
          ) : (
            <AppText color='muted'>Selecione um grupo</AppText>
          )}
        </View>

        {isOpen ? (
          <ChevronUpIcon size={18} color={colors.black[700]} />
        ) : (
          <ChevronDownIcon size={18} color={colors.black[700]} />
        )}
      </Pressable>

      {isOpen && (
        <View className='overflow-hidden rounded-xl border border-neutral-border bg-white'>
          {groups.map((group) => {
            const isSelected = group.id === value;

            return (
              <Pressable
                key={group.id}
                accessibilityRole='button'
                accessibilityState={{ selected: isSelected }}
                onPress={() => handleSelect(group.id)}
                className={`flex-row items-center justify-between gap-3 border-b border-neutral-borderSub px-4 py-3 ${
                  isSelected ? 'bg-forestGreen-50' : 'bg-white'
                }`}
              >
                <View className='flex-1 gap-1'>
                  <AppText weight='medium'>{group.nome}</AppText>

                  <AppText size='sm' color='muted'>
                    {group.quantidade} animais
                  </AppText>
                </View>

                {isSelected && <CheckIcon size={18} color={colors.forestGreen[400]} />}
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}
