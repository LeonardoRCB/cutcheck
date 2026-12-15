import { ElementType } from 'react';
import { Pressable, useTheme, IPressableProps } from 'native-base';
import { IconProps } from 'phosphor-react-native';

type Props = IPressableProps & {
  icon: ElementType<IconProps>;
  iconSize?: number;
  color?: string;
};

export function RoundIconButton({ icon: Icon, iconSize = 30, color, ...rest }: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      size={14}
      rounded="full"
      bg="gray.700"
      alignItems="center"
      justifyContent="center"
      _pressed={{ bg: 'gray.400' }}
      hitSlop={8}
      {...rest}
    >
      <Icon size={iconSize} weight="bold" color={color ?? colors.secondary[700]} />
    </Pressable>
  );
}
