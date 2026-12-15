import { Modal as RNModal } from 'react-native';
import { Box, Center, HStack, Text } from 'native-base';

import { Button } from './Button';

type Props = {
  visible: boolean;
  title: string;
  color?: 'green' | 'purple';
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({ visible, title, color = 'green', isLoading, onConfirm, onCancel }: Props) {
  const borderColor = color === 'green' ? 'green.500' : 'primary.700';
  const variant = color === 'green' ? 'solid' : 'purple';

  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onCancel} statusBarTranslucent>
      <Center flex={1} bg="rgba(0,0,0,0.35)" px={12}>
        <Box w="full" bg="gray.700" borderWidth={2} borderColor={borderColor} rounded="sm" px={6} py={7}>
          <Text color="white" fontFamily="heading" fontSize="md" textAlign="center" mb={6}>
            {title}
          </Text>
          <HStack space={5}>
            <Button flex={1} title="sim" variant={variant} isLoading={isLoading} onPress={onConfirm} />
            <Button flex={1} title="não" variant={variant} isDisabled={isLoading} onPress={onCancel} />
          </HStack>
        </Box>
      </Center>
    </RNModal>
  );
}
