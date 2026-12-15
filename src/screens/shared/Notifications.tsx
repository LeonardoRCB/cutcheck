import { useMemo } from 'react';
import { FlatList } from 'react-native';
import { Box, Text, VStack } from 'native-base';
import { useNavigation } from '@react-navigation/native';

import { Header } from '../../components/Header';
import { AccentCard } from '../../components/AccentCard';
import { EmptyState } from '../../components/EmptyState';
import { useApp } from '../../contexts/AppContext';
import { formatDate, formatTime } from '../../utils/format';

/** Avisos de agendamentos cancelados pela outra parte. */
export function Notifications() {
  const navigation = useNavigation();
  const { user, myAppointments, getBarbershop, getUser } = useApp();

  const notices = useMemo(
    () => myAppointments
      .filter(item => item.status === 'canceled' && item.cancellation && item.cancellation.by !== user?.role)
      .sort((a, b) => (b.cancellation?.at ?? '').localeCompare(a.cancellation?.at ?? '')),
    [myAppointments, user],
  );

  return (
    <VStack flex={1} bg="gray.700">
      <Header title="Notificações" />

      <FlatList
        data={notices}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 36, paddingBottom: 32 }}
        ItemSeparatorComponent={() => <Box h={3} />}
        renderItem={({ item }) => {
          const who = user?.role === 'client'
            ? getBarbershop(item.barbershopId)?.name ?? 'A barbearia'
            : (() => {
              const client = getUser(item.clientId);
              return client ? `${client.firstName} ${client.lastName}` : 'O cliente';
            })();

          return (
            <AccentCard onPress={() => navigation.navigate('checkinDetails', { appointmentId: item.id })}>
              <VStack px={4} py={3}>
                <Text color="gray.100" fontFamily="heading" fontSize="md">
                  {who} cancelou o agendamento
                </Text>
                <Text color="gray.200" fontSize="sm">
                  {formatDate(item.date)} às {formatTime(item.date)}h
                </Text>
                <Text color="gray.300" fontSize="sm" mt={1} numberOfLines={2}>
                  "{item.cancellation?.reason}"
                </Text>
              </VStack>
            </AccentCard>
          );
        }}
        ListEmptyComponent={<EmptyState message="Você não possui notificações" />}
      />
    </VStack>
  );
}
