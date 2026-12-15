import { Pressable, Text, IPressableProps } from 'native-base';

type Props = IPressableProps & {
  title: string;
  isActive?: boolean;
  color?: 'secondary.700' | 'green.700';
};

export function TabButton({ title, isActive = false, color = 'secondary.700', ...rest }: Props) {
  return (
    <Pressable
      flex={1}
      h={9}
      rounded="sm"
      alignItems="center"
      justifyContent="center"
      bg={isActive ? 'transparent' : 'gray.500'}
      borderWidth={isActive ? 2 : 0}
      borderColor={color}
      _pressed={{ opacity: 0.7 }}
      {...rest}
    >
      <Text color={isActive ? color : 'gray.300'} fontSize="sm" textTransform="uppercase">
        {title}
      </Text>
    </Pressable>
  );
}
