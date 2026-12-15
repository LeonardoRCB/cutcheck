import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Heading, Text, VStack } from 'native-base';
import { ClipboardText, XSquare } from 'phosphor-react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';

import { RootStackParamList } from '../../@types/navigation';
import { Header } from '../../components/Header';
import { DetailCard, InfoRow } from '../../components/DetailCard';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { useApp } from '../../contexts/AppContext';
import { useAppToast } from '../../hooks/useAppToast';
import {
  formatCheckinNumber,
  formatCurrency,
  formatDate,
  formatRegisteredAt,
  formatTime,
} from '../../utils/format';

/**
 * Detalhes de um agendamento. Usada pelo cliente e pelo barbeiro:
 * qualquer um dos dois pode cancelar, escrevendo o motivo, e a outra parte vê esse aviso.
 */
export function CheckinDetails() {
  const navigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, 'checkinDetails'>>();
  const { user, getAppointment, getBarbershop, getService, getUser, cancelAppointment } = useApp();
  const showToast = useAppToast();

  const [reason, setReason] = useState('');
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const appointment = getAppointment(params.appointmentId);

  if (!appointment || !user) {
    return (
      <VStack flex={1} bg="gray.700">
        <Header title="Detalhes" />
        <Text color="gray.300" textAlign="center" mt={12}>Agendamento não encontrado.</Text>
      </VStack>
    );
  }

  const barbershop = getBarbershop(appointment.barbershopId);
  const service = getService(appointment.serviceId);
  const client = getUser(appointment.clientId);
  const isCanceled = appointment.status === 'canceled';
  const isPast = new Date(appointment.date) < new Date();
  const canCancel = !isCanceled && !isPast;

  function handleCancelPress() {
    if (!reason.trim()) {
      return showToast('Escreva o motivo do cancelamento.');
    }
    setConfirmVisible(true);
  }

  async function handleConfirmCancel() {
    try {
      setIsLoading(true);
      await cancelAppointment(params.appointmentId, reason);
      setConfirmVisible(false);
      showToast('Agendamento cancelado.', 'success');
      navigation.goBack();
    } catch {
      setIsLoading(false);
      showToast('Não foi possível cancelar o agendamento.');
    }
  }

  const canceledByLabel = appointment.cancellation?.by === 'barber' ? 'pela barbearia' : 'pelo cliente';

  return (
    <VStack flex={1} bg="gray.700">
      <Header title="Detalhes" />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 36, paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          <Heading color="gray.100" fontSize="lg" mb={7}>
            Check-in
          </Heading>

          <DetailCard
            title={`Check-in Nº ${formatCheckinNumber(appointment.number)}`}
            icon={ClipboardText}
            footer={formatRegisteredAt(appointment.createdAt)}
          >
            {user.role === 'barber' ? (
              <InfoRow label="Cliente" value={client ? `${client.firstName} ${client.lastName}` : '-'} />
            ) : (
              <InfoRow label="Barbearia" value={barbershop?.name ?? '-'} />
            )}
            <InfoRow label={service?.name ?? 'Serviço'} value={formatCurrency(service?.price ?? 0)} />
            <InfoRow label="Data" value={formatDate(appointment.date)} />
            <InfoRow label="Horário" value={`${formatTime(appointment.date)}h`} />
          </DetailCard>

          {isCanceled && appointment.cancellation && (
            <VStack mt={8}>
              <DetailCard
                title={`Cancelado ${canceledByLabel}`}
                icon={XSquare}
                footer={`Cancelado em ${formatDate(appointment.cancellation.at)} às ${formatTime(appointment.cancellation.at)}`}
              >
                <Text color="gray.200" fontSize="md">{appointment.cancellation.reason}</Text>
              </DetailCard>
            </VStack>
          )}

          {canCancel && (
            <>
              <VStack mt={8}>
                <DetailCard title="Aviso de cancelamento" icon={XSquare}>
                  <Input
                    bg="transparent"
                    h={40}
                    px={0}
                    multiline
                    textAlignVertical="top"
                    placeholder="Motivo do cancelamento"
                    value={reason}
                    onChangeText={setReason}
                    maxLength={300}
                    _focus={{ bg: 'transparent', borderWidth: 0 }}
                  />
                </DetailCard>
              </VStack>

              <Button mt={12} title="Cancelar Agendamento" onPress={handleCancelPress} />
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      <ConfirmDialog
        visible={confirmVisible}
        title="Deseja cancelar?"
        isLoading={isLoading}
        onConfirm={handleConfirmCancel}
        onCancel={() => setConfirmVisible(false)}
      />
    </VStack>
  );
}
