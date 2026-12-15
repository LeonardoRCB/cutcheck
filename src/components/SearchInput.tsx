import { useState } from 'react';
import { Box, HStack, Text, useTheme, IInputProps } from 'native-base';
import { MagnifyingGlass } from 'phosphor-react-native';

import { Input } from './Input';

type Props = IInputProps & {
  value: string;
  onChangeText: (text: string) => void;
};

/** Campo de busca com o "PESQUISAR" centralizado, como no design. */
export function SearchInput({ value, onChangeText, ...rest }: Props) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <Box position="relative" {...rest}>
      <Input
        bg="gray.500"
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        textAlign="center"
        returnKeyType="search"
        _focus={{ bg: 'gray.500', borderWidth: 1, borderColor: 'gray.400' }}
      />

      {!value && !focused && (
        <HStack
          position="absolute"
          top={0}
          bottom={0}
          left={0}
          right={0}
          alignItems="center"
          justifyContent="center"
          pointerEvents="none"
        >
          <MagnifyingGlass size={16} weight="bold" color={colors.gray[300]} />
          <Text ml={1} color="gray.300" fontFamily="heading" fontSize="sm">
            PESQUISAR
          </Text>
        </HStack>
      )}
    </Box>
  );
}
