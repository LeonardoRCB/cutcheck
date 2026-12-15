import { FlatList } from 'react-native';
import { Box, Heading, VStack } from 'native-base';
import { Scissors } from 'phosphor-react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';

import { RootStackParamList } from '../../@types/navigation';
import { Header } from '../../components/Header';
import { BarbershopCard } from '../../components/BarbershopCard';
import { ServiceCard } from '../../components/ServiceCard';
import { EmptyState } from '../../components/EmptyState';
import { useApp } from '../../contexts/AppContext';

export function BarbershopServices() {
  const navigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, 'barbershop'>>();
  const { getBarbershop, getServices } = useApp();

  const barbershop = getBarbershop(params.barbershopId);
  const services = getServices(params.barbershopId);

  function handleSelect(serviceId: string) {
    navigation.navigate('schedule', { barbershopId: params.barbershopId, serviceId });
  }

  return (
    <VStack flex={1} bg="gray.700">
      <Header title="Serviços" />

      <FlatList
        data={services}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 44, paddingBottom: 32 }}
        ItemSeparatorComponent={() => <Box h={3} />}
        ListHeaderComponent={
          <VStack mb={6}>
            {barbershop && <BarbershopCard barbershop={barbershop} />}
            <Heading color="gray.100" fontSize="lg" mt={6}>
              Lista de serviços
            </Heading>
          </VStack>
        }
        renderItem={({ item }) => (
          <ServiceCard
            name={item.name}
            price={item.price}
            icon={Scissors}
            iconLabel={`Agendar ${item.name}`}
            onPress={() => handleSelect(item.id)}
            onIconPress={() => handleSelect(item.id)}
          />
        )}
        ListEmptyComponent={<EmptyState message="Esta barbearia ainda não cadastrou serviços" />}
      />
    </VStack>
  );
}
