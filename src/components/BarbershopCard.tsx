import { HStack, Pressable, Text, VStack, useTheme } from 'native-base';
import { Heart } from 'phosphor-react-native';

import { Barbershop } from '../@types/models';
import { AccentCard } from './AccentCard';
import { BarbershopImage } from './BarbershopImage';

type Props = {
  barbershop: Barbershop;
  accentColor?: string;
  onPress?: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
};

export function BarbershopCard({ barbershop, accentColor, onPress, isFavorite, onToggleFavorite }: Props) {
  const { colors } = useTheme();

  return (
    <AccentCard accentColor={accentColor} onPress={onPress}>
      <HStack alignItems="center" px={3} py={2.5}>
        <BarbershopImage uri={barbershop.imageUrl} size={20} />

        <VStack flex={1} ml={3}>
          <Text color="gray.100" fontFamily="heading" fontSize="lg" numberOfLines={1}>
            {barbershop.name}
          </Text>
          <Text color="gray.200" fontSize="xs">
            {barbershop.city}, {barbershop.state}
          </Text>
          <Text color="gray.200" fontSize="xs" numberOfLines={1}>
            {barbershop.address}.
          </Text>
        </VStack>

        {onToggleFavorite && (
          <Pressable
            onPress={onToggleFavorite}
            hitSlop={12}
            ml={2}
            accessibilityLabel={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          >
            <Heart size={38} weight={isFavorite ? 'fill' : 'light'} color={colors.green[700]} />
          </Pressable>
        )}
      </HStack>
    </AccentCard>
  );
}
