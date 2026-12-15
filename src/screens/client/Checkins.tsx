import { useMemo, useState } from 'react';
import { FlatList } from 'react-native';
import { Box, HStack, VStack } from 'native-base';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';

import { RootStackParamList } from '../../@types/navigation';
import { Header } from '../../components/Header';
import { TabButton } from '../../components/TabButton';
import { SearchInput } from '../../components/SearchInput';
import { AppointmentCard } from '../../components/AppointmentCard';
import { BarbershopCard } from '../../components/BarbershopCard';
import { EmptyState } from '../../components/EmptyState';
import { ListRefreshControl } from '../../components/ListRefreshControl';
import { useApp } from '../../contexts/AppContext';
import { matchesSearch } from '../../utils/format';

type Tab = 'checkins' | 'favorites';

export function Checkins() {
  const navigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, 'checkins'>>();
  const { myAppointments, barbershops, getBarbershop, getService, isFavorite, toggleFavorite } = useApp();

  const [tab, setTab] = useState<Tab>(params?.tab ?? 'checkins');
  const [search, setSearch] = useState('');

  const appointments = useMemo(() => {
    const items = myAppointments.map(appointment => ({
      appointment,
      barbershop: getBarbershop(appointment.barbershopId),
      service: getService(appointment.serviceId),
    }));

    // Agendados primeiro, cancelados no fim
    const sorted = [
      ...items.filter(item => item.appointment.status === 'scheduled'),
      ...items.filter(item => item.appointment.status === 'canceled').reverse(),
    ];

    if (!search.trim()) return sorted;
    return sorted.filter(item => (
      matchesSearch(item.barbershop?.name ?? '', search) || matchesSearch(item.service?.name ?? '', search)
    ));
  }, [myAppointments, getBarbershop, getService, search]);

  const favorites = useMemo(
    () => barbershops.filter(item => isFavorite(item.id) && (!search.trim() || matchesSearch(item.name, search))),
    [barbershops, isFavorite, search],
  );

  return (
    <VStack flex={1} bg="gray.700">
      <Header title="Check-ins" />

      <VStack px={6} pt={12}>
        <HStack space={3} mb={12}>
          <TabButton title="Check-ins" isActive={tab === 'checkins'} onPress={() => setTab('checkins')} />
          <TabButton
            title="Favoritos"
            color="green.700"
            isActive={tab === 'favorites'}
            onPress={() => setTab('favorites')}
          />
        </HStack>

        <SearchInput value={search} onChangeText={setSearch} mb={12} />
      </VStack>

      {tab === 'checkins' ? (
        <FlatList
          data={appointments}
          keyExtractor={item => item.appointment.id}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
          ItemSeparatorComponent={() => <Box h={3} />}
          keyboardShouldPersistTaps="handled"
          refreshControl={<ListRefreshControl />}
          renderItem={({ item }) => (
            <AppointmentCard
              title={item.barbershop?.name ?? 'Barbearia'}
              serviceName={item.service?.name ?? 'Serviço removido'}
              price={item.service?.price ?? 0}
              date={item.appointment.date}
              canceled={item.appointment.status === 'canceled'}
              onPress={() => navigation.navigate('checkinDetails', { appointmentId: item.appointment.id })}
            />
          )}
          ListEmptyComponent={
            <EmptyState message={search ? 'Nenhum agendamento encontrado' : 'Você ainda não possui agendamentos'} />
          }
        />
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
          ItemSeparatorComponent={() => <Box h={3} />}
          keyboardShouldPersistTaps="handled"
          refreshControl={<ListRefreshControl />}
          renderItem={({ item }) => (
            <BarbershopCard
              barbershop={item}
              accentColor="green.700"
              isFavorite
              onToggleFavorite={() => toggleFavorite(item.id)}
              onPress={() => navigation.navigate('barbershop', { barbershopId: item.id })}
            />
          )}
          ListEmptyComponent={<EmptyState message="Você ainda não possui favoritos" />}
        />
      )}
    </VStack>
  );
}
