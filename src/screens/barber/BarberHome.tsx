import { useMemo, useState } from 'react';
import { FlatList } from 'react-native';
import { Box, Heading, VStack } from 'native-base';
import { useNavigation } from '@react-navigation/native';

import { Header } from '../../components/Header';
import { SearchInput } from '../../components/SearchInput';
import { AppointmentCard } from '../../components/AppointmentCard';
import { EmptyState } from '../../components/EmptyState';
import { ListRefreshControl } from '../../components/ListRefreshControl';
import { useApp } from '../../contexts/AppContext';
import { matchesSearch } from '../../utils/format';

/** Início do barbeiro. Cabeçalho e busca ficam fixos; só a lista rola, e puxar para baixo atualiza. */
export function BarberHome() {
  const navigation = useNavigation();
  const { myAppointments, getService, getUser } = useApp();
  const [search, setSearch] = useState('');

  const upcoming = useMemo(() => {
    const now = new Date();
    return myAppointments
      .filter(item => item.status === 'scheduled' && new Date(item.date) >= now)
      .map(appointment => {
        const client = getUser(appointment.clientId);
        return {
          appointment,
          clientName: client ? `${client.firstName} ${client.lastName}` : 'Cliente',
          service: getService(appointment.serviceId),
        };
      })
      .filter(item => (
        !search.trim() || matchesSearch(item.clientName, search) || matchesSearch(item.service?.name ?? '', search)
      ));
  }, [myAppointments, getService, getUser, search]);

  return (
    <VStack flex={1} bg="gray.700">
      <Header showLogo />

      <VStack px={6} pt={12}>
        <SearchInput value={search} onChangeText={setSearch} mb={12} />
        <Heading color="gray.100" fontSize="lg" mb={5}>
          Agendamentos
        </Heading>
      </VStack>

      <FlatList
        data={upcoming}
        keyExtractor={item => item.appointment.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
        ItemSeparatorComponent={() => <Box h={3} />}
        keyboardShouldPersistTaps="handled"
        refreshControl={<ListRefreshControl />}
        renderItem={({ item }) => (
          <AppointmentCard
            title={item.clientName}
            serviceName={item.service?.name ?? 'Serviço removido'}
            price={item.service?.price ?? 0}
            date={item.appointment.date}
            onPress={() => navigation.navigate('checkinDetails', { appointmentId: item.appointment.id })}
          />
        )}
        ListEmptyComponent={
          <EmptyState message={search ? 'Nenhum agendamento encontrado' : 'Você ainda não possui agendamentos'} />
        }
      />
    </VStack>
  );
}
