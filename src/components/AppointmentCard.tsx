import { HStack, Text, VStack } from 'native-base';
import { Plus } from 'phosphor-react-native';

import { formatCurrency, formatShortDate, formatTime } from '../utils/format';
import { AccentCard } from './AccentCard';
import { RoundIconButton } from './RoundIconButton';

type Props = {
  title: string;
  serviceName: string;
  price: number;
  date: string;
  canceled?: boolean;
  onPress: () => void;
};

export function AppointmentCard({ title, serviceName, price, date, canceled, onPress }: Props) {
  return (
    <AccentCard accentColor={canceled ? 'gray.400' : 'secondary.700'} onPress={onPress}>
      <HStack alignItems="center" pl={3} pr={3} py={2.5}>
        <VStack flex={1} mr={10}>
          <HStack alignItems="center" justifyContent="space-between">
            <Text color="gray.100" fontFamily="heading" fontSize="lg" numberOfLines={1} flexShrink={1}>
              {title}
            </Text>
            {canceled && (
              <Text color="gray.300" fontSize="xs" ml={2}>
                CANCELADO
              </Text>
            )}
          </HStack>

          <HStack justifyContent="space-between">
            <Text color="gray.200" fontSize="md">{serviceName}</Text>
            <Text color="gray.200" fontSize="md">{formatCurrency(price)}</Text>
          </HStack>

          <HStack justifyContent="space-between">
            <Text color="gray.200" fontSize="md">Horário</Text>
            <Text color="gray.200" fontSize="md">
              {formatShortDate(date)} · {formatTime(date)}h
            </Text>
          </HStack>
        </VStack>

        <RoundIconButton icon={Plus} iconSize={34} onPress={onPress} accessibilityLabel="Ver detalhes" />
      </HStack>
    </AccentCard>
  );
}
