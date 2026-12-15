import { Box, Text, useToast } from 'native-base';

/** Mensagens rápidas no topo da tela (erros de validação, confirmações). */
export function useAppToast() {
  const toast = useToast();

  return (message: string, type: 'error' | 'success' = 'error') => {
    toast.closeAll();
    toast.show({
      placement: 'top',
      duration: 2500,
      render: () => (
        <Box
          bg="gray.500"
          borderLeftWidth={4}
          borderLeftColor={type === 'error' ? 'secondary.700' : 'green.500'}
          px={4}
          py={3}
          rounded="sm"
          mx={4}
          mt={12}
        >
          <Text color="gray.100" fontSize="sm">{message}</Text>
        </Box>
      ),
    });
  };
}
