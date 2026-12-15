import { Center, Text, useTheme } from 'native-base';
import { ChatTeardropText } from 'phosphor-react-native';

type Props = {
  message: string;
};

export function EmptyState({ message }: Props) {
  const { colors } = useTheme();

  return (
    <Center mt={12} px={10}>
      <ChatTeardropText size={44} color={colors.gray[400]} />
      <Text color="gray.300" fontSize="lg" textAlign="center" mt={4} lineHeight="md">
        {message}
      </Text>
    </Center>
  );
}
