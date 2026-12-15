import { useState } from 'react';
import { ScrollView } from 'react-native';
import { Heading, HStack, IconButton, Pressable, Text, VStack, useTheme } from 'native-base';
import { Minus, Plus } from 'phosphor-react-native';

import { OpeningHours as OpeningHoursType } from '../../@types/models';
import { Header } from '../../components/Header';
import { AccentCard } from '../../components/AccentCard';
import { Button } from '../../components/Button';
import { useApp } from '../../contexts/AppContext';
import { useAppToast } from '../../hooks/useAppToast';
import { minutesToTime, timeToMinutes, WEEKDAYS_SHORT } from '../../utils/format';
import { DEFAULT_OPENING_HOURS } from '../../services/mockData';

const INTERVALS = [15, 30, 45, 60];
const TIME_STEP = 30;

function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      flex={1}
      h={12}
      rounded="sm"
      alignItems="center"
      justifyContent="center"
      bg={selected ? 'secondary.700' : 'gray.700'}
      _pressed={{ opacity: 0.7 }}
      accessibilityState={{ selected }}
    >
      <Text color={selected ? 'gray.700' : 'white'} fontFamily="heading" fontSize="sm">
        {label}
      </Text>
    </Pressable>
  );
}

function TimeStepper({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const { colors } = useTheme();
  const minutes = timeToMinutes(value);

  return (
    <HStack alignItems="center" justifyContent="space-between">
      <Text color="gray.200" fontSize="md">{label}</Text>
      <HStack alignItems="center">
        <IconButton
          icon={<Minus size={22} weight="bold" color={colors.secondary[700]} />}
          onPress={() => onChange(minutesToTime(Math.max(0, minutes - TIME_STEP)))}
          rounded="full"
          accessibilityLabel={`Diminuir ${label}`}
        />
        <Text color="white" fontFamily="heading" fontSize="lg" w={16} textAlign="center">
          {value}
        </Text>
        <IconButton
          icon={<Plus size={22} weight="bold" color={colors.secondary[700]} />}
          onPress={() => onChange(minutesToTime(Math.min(24 * 60 - TIME_STEP, minutes + TIME_STEP)))}
          rounded="full"
          accessibilityLabel={`Aumentar ${label}`}
        />
      </HStack>
    </HStack>
  );
}

/** Barbeiro define os dias e horários em que atende. Os horários livres do cliente saem daqui. */
export function OpeningHours() {
  const { myBarbershop, updateOpeningHours } = useApp();
  const showToast = useAppToast();
  const [hours, setHours] = useState<OpeningHoursType>(myBarbershop?.openingHours ?? DEFAULT_OPENING_HOURS);

  function toggleWeekday(day: number) {
    setHours(prev => ({
      ...prev,
      weekdays: prev.weekdays.includes(day)
        ? prev.weekdays.filter(item => item !== day)
        : [...prev.weekdays, day].sort(),
    }));
  }

  function handleSave() {
    if (!hours.weekdays.length) return showToast('Escolha pelo menos um dia de atendimento.');
    if (timeToMinutes(hours.end) - timeToMinutes(hours.start) < hours.intervalMinutes) {
      return showToast('O horário de fechamento precisa ser depois da abertura.');
    }
    updateOpeningHours(hours);
    showToast('Horário de atendimento salvo.', 'success');
  }

  return (
    <VStack flex={1} bg="gray.700">
      <Header title="Horário de atendimento" />

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 36, paddingBottom: 40 }}>
        <Heading color="gray.100" fontSize="lg" mb={5}>
          Dias de atendimento
        </Heading>
        <AccentCard>
          <HStack space={1.5} p={3}>
            {WEEKDAYS_SHORT.map((label, day) => (
              <Chip key={label} label={label} selected={hours.weekdays.includes(day)} onPress={() => toggleWeekday(day)} />
            ))}
          </HStack>
        </AccentCard>

        <Heading color="gray.100" fontSize="lg" mt={8} mb={5}>
          Horário
        </Heading>
        <AccentCard>
          <VStack px={5} py={3}>
            <TimeStepper label="Abertura" value={hours.start} onChange={start => setHours(prev => ({ ...prev, start }))} />
            <TimeStepper label="Fechamento" value={hours.end} onChange={end => setHours(prev => ({ ...prev, end }))} />
          </VStack>
        </AccentCard>

        <Heading color="gray.100" fontSize="lg" mt={8} mb={5}>
          Intervalo entre horários
        </Heading>
        <AccentCard>
          <HStack space={2} p={3}>
            {INTERVALS.map(value => (
              <Chip
                key={value}
                label={`${value} min`}
                selected={hours.intervalMinutes === value}
                onPress={() => setHours(prev => ({ ...prev, intervalMinutes: value }))}
              />
            ))}
          </HStack>
        </AccentCard>

        <Button mt={12} title="Salvar" onPress={handleSave} />
      </ScrollView>
    </VStack>
  );
}
