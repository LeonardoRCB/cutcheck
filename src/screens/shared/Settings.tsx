import { VStack } from 'native-base';

import { Header } from '../../components/Header';
import { EmptyState } from '../../components/EmptyState';

export function Settings() {
  return (
    <VStack flex={1} bg="gray.700">
      <Header title="Configurações" />
      <EmptyState message="Em breve você poderá ajustar suas preferências aqui" />
    </VStack>
  );
}
