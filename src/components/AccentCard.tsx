import { ReactNode } from 'react';
import { Box, HStack, Pressable, IBoxProps } from 'native-base';

type Props = IBoxProps & {
  accentColor?: string;
  onPress?: () => void;
  children: ReactNode;
};

/** Cartão com a faixa colorida à esquerda, usado em quase todas as listas. */
export function AccentCard({ accentColor = 'secondary.700', onPress, children, ...rest }: Props) {
  const content = (
    <HStack bg="gray.500" rounded="sm" overflow="hidden" {...rest}>
      <Box w={2} bg={accentColor} />
      <Box flex={1}>{children}</Box>
    </HStack>
  );

  if (!onPress) return content;

  return (
    <Pressable onPress={onPress} _pressed={{ opacity: 0.8 }}>
      {content}
    </Pressable>
  );
}
