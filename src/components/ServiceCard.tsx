import { ElementType } from 'react';
import { HStack, Text, VStack } from 'native-base';
import { IconProps } from 'phosphor-react-native';

import { formatCurrency } from '../utils/format';
import { AccentCard } from './AccentCard';
import { RoundIconButton } from './RoundIconButton';

type Props = {
  name: string;
  price: number;
  icon: ElementType<IconProps>;
  onPress?: () => void;
  onIconPress: () => void;
  iconLabel: string;
};

export function ServiceCard({ name, price, icon, onPress, onIconPress, iconLabel }: Props) {
  return (
    <AccentCard onPress={onPress}>
      <HStack alignItems="center" justifyContent="space-between" pl={5} pr={3} py={3}>
        <VStack flex={1}>
          <Text color="white" fontFamily="heading" fontSize="lg">{name}</Text>
          <Text color="gray.200" fontSize="sm">{formatCurrency(price)}</Text>
        </VStack>

        <RoundIconButton icon={icon} onPress={onIconPress} accessibilityLabel={iconLabel} />
      </HStack>
    </AccentCard>
  );
}
