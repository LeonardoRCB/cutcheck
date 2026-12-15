import { useState } from 'react';
import { FlatList } from 'react-native';
import { Box, Heading, HStack, IconButton, VStack, useTheme } from 'native-base';
import { Plus, Trash } from 'phosphor-react-native';

import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { ServiceCard } from '../../components/ServiceCard';
import { EmptyState } from '../../components/EmptyState';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useApp } from '../../contexts/AppContext';
import { useAppToast } from '../../hooks/useAppToast';
import { parseCurrency } from '../../utils/format';

/** Barbeiro cadastra e remove os serviços e preços da barbearia. */
export function BarberServices() {
  const { colors } = useTheme();
  const { myBarbershop, getServices, addService, removeService } = useApp();
  const showToast = useAppToast();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [toRemove, setToRemove] = useState<string | null>(null);

  const services = myBarbershop ? getServices(myBarbershop.id) : [];

  function handleAdd() {
    const value = parseCurrency(price);
    if (!name.trim()) return showToast('Informe o nome do serviço.');
    if (Number.isNaN(value) || value <= 0) return showToast('Informe um valor válido. Ex.: 25,00');

    addService(name, value);
    setName('');
    setPrice('');
  }

  return (
    <VStack flex={1} bg="gray.700">
      <Header title="Serviços" />

      <VStack px={5} pt={6}>
        <Heading color="gray.100" fontSize="lg" mb={6}>
          Lista de serviços
        </Heading>

        <HStack alignItems="center" mb={24}>
          <VStack flex={1} space={2.5} mr={4}>
            <Input
              bg="gray.500"
              textAlign="center"
              placeholder="Serviço"
              value={name}
              onChangeText={setName}
              _focus={{ bg: 'gray.500', borderWidth: 1, borderColor: 'green.500' }}
            />
            <Input
              bg="gray.500"
              textAlign="center"
              placeholder="Valor"
              keyboardType="decimal-pad"
              value={price}
              onChangeText={setPrice}
              onSubmitEditing={handleAdd}
              _focus={{ bg: 'gray.500', borderWidth: 1, borderColor: 'green.500' }}
            />
          </VStack>

          <IconButton
            icon={<Plus size={40} weight="bold" color={colors.secondary[700]} />}
            onPress={handleAdd}
            rounded="full"
            _pressed={{ bg: 'gray.500' }}
            accessibilityLabel="Adicionar serviço"
          />
        </HStack>
      </VStack>

      <FlatList
        data={services}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
        ItemSeparatorComponent={() => <Box h={3} />}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ServiceCard
            name={item.name}
            price={item.price}
            icon={Trash}
            iconLabel={`Remover ${item.name}`}
            onIconPress={() => setToRemove(item.id)}
          />
        )}
        ListEmptyComponent={<EmptyState message="Cadastre o primeiro serviço da sua barbearia" />}
      />

      <ConfirmDialog
        visible={!!toRemove}
        title="Deseja remover este serviço?"
        onConfirm={() => {
          if (toRemove) removeService(toRemove);
          setToRemove(null);
        }}
        onCancel={() => setToRemove(null)}
      />
    </VStack>
  );
}
