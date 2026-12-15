import { ScrollView } from 'react-native';
import { Heading, Text, VStack } from 'native-base';
import { CheckCircle, XSquare } from 'phosphor-react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';

import { RootStackParamList } from '../../@types/navigation';
import { Header } from '../../components/Header';
import { BarbershopCard } from '../../components/BarbershopCard';
import { DetailCard, InfoRow } from '../../components/DetailCard';
import { Button } from '../../components/Button';
import { useApp } from '../../contexts/AppContext';
import { formatCurrency, formatDate, formatRegisteredAt, formatTime } from '../../utils/format';

/** Tela exibida logo depois de o cliente finalizar o agendamento. */
export function CheckinConfirmation() {
  const navigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, 'checkinConfirmation'>>();
  const { getAppointment, getBarbershop, getService } = useApp();

  const appointment = getAppointment(params.appointmentId);
  const barbershop = appointment && getBarbershop(appointment.barbershopId);
  const service = appointment && getService(appointment.serviceId);

  if (!appointment) {
    return (
      <VStack flex={1} bg="gray.700">
        <Header title="Check-in" />
        <Text color="gray.300" textAlign="center" mt={12}>Agendamento não encontrado.</Text>
      </VStack>
    );
  }

  const isCanceled = appointment.status === 'canceled';

  return (
    <VStack flex={1} bg="gray.700">
      <Header title="Check-in" />

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 44, paddingBottom: 40 }}>
        {barbershop && <BarbershopCard barbershop={barbershop} />}

        <Heading color="gray.100" fontSize="lg" mt={6} mb={8}>
          {isCanceled ? 'Check-in cancelado' : 'Check-in finalizado'}
        </Heading>

        <DetailCard
          title={isCanceled ? 'Check-in cancelado' : 'Check-in realizado!'}
          icon={isCanceled ? XSquare : CheckCircle}
          footer={formatRegisteredAt(appointment.createdAt)}
        >
          <InfoRow label={service?.name ?? 'Serviço'} value={formatCurrency(service?.price ?? 0)} />
          <InfoRow label="Data" value={formatDate(appointment.date)} />
          <InfoRow label="Horário" value={`${formatTime(appointment.date)}h`} />
        </DetailCard>

        {!isCanceled && (
          <Button
            mt={12}
            title="Cancelar Agendamento"
            onPress={() => navigation.navigate('checkinDetails', { appointmentId: appointment.id })}
          />
        )}
      </ScrollView>
    </VStack>
  );
}
