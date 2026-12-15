import { useEffect, useMemo, useState } from 'react';
import { ScrollView } from 'react-native';
import { Box, Heading, HStack, IconButton, Pressable, Text, VStack, useTheme } from 'native-base';
import { CaretLeft, CaretRight } from 'phosphor-react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';

import { RootStackParamList } from '../../@types/navigation';
import { Header } from '../../components/Header';
import { BarbershopCard } from '../../components/BarbershopCard';
import { AccentCard } from '../../components/AccentCard';
import { Button } from '../../components/Button';
import { useApp } from '../../contexts/AppContext';
import { useAppToast } from '../../hooks/useAppToast';
import { formatCurrency, isSameDay, MONTHS, WEEKDAYS_SHORT } from '../../utils/format';
import { buildDate, getAvailableTimes, getOpenDaysOfMonth } from '../../utils/schedule';

/** Quantos meses à frente o cliente pode agendar. */
const MAX_MONTHS_AHEAD = 2;

function SelectableChip({ selected, onPress, children }: { selected: boolean; onPress: () => void; children: React.ReactNode }) {
  return (
    <Pressable
      onPress={onPress}
      bg={selected ? 'secondary.700' : 'transparent'}
      rounded="sm"
      px={2.5}
      py={1.5}
      mr={1}
      alignItems="center"
      _pressed={{ bg: selected ? 'secondary.500' : 'gray.400' }}
    >
      {children}
    </Pressable>
  );
}

export function Schedule() {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, 'schedule'>>();
  const { getBarbershop, getService, appointments, createAppointment } = useApp();
  const showToast = useAppToast();

  const barbershop = getBarbershop(params.barbershopId);
  const service = getService(params.serviceId);

  const today = new Date();
  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const viewDate = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);

  const days = useMemo(
    () => (barbershop ? getOpenDaysOfMonth(barbershop.openingHours, viewDate.getFullYear(), viewDate.getMonth()) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [barbershop, monthOffset],
  );

  const shopAppointments = useMemo(
    () => appointments.filter(item => item.barbershopId === params.barbershopId),
    [appointments, params.barbershopId],
  );

  const times = useMemo(
    () => (barbershop && selectedDay ? getAvailableTimes(barbershop.openingHours, selectedDay, shopAppointments) : []),
    [barbershop, selectedDay, shopAppointments],
  );

  // Ao trocar de mês, seleciona o primeiro dia que ainda tem horário livre
  useEffect(() => {
    if (!barbershop) return;
    const firstWithTimes = days.find(day => getAvailableTimes(barbershop.openingHours, day, shopAppointments).length);
    setSelectedDay(firstWithTimes ?? days[0] ?? null);
    setSelectedTime(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [days]);

  async function handleFinish() {
    if (!selectedDay || !selectedTime) {
      return showToast('Escolha o dia e o horário.');
    }

    try {
      setIsLoading(true);
      const appointment = await createAppointment({
        barbershopId: params.barbershopId,
        serviceId: params.serviceId,
        date: buildDate(selectedDay, selectedTime),
      });
      navigation.reset({
        index: 1,
        routes: [
          { name: 'clientHome' },
          { name: 'checkinConfirmation', params: { appointmentId: appointment.id } },
        ],
      });
    } catch (error) {
      setIsLoading(false);
      setSelectedTime(null);
      showToast(error instanceof Error ? error.message : 'Não foi possível agendar.');
    }
  }

  if (!barbershop || !service) {
    return (
      <VStack flex={1} bg="gray.700">
        <Header title="Horários" />
        <Text color="gray.300" textAlign="center" mt={12}>Serviço indisponível.</Text>
      </VStack>
    );
  }

  return (
    <VStack flex={1} bg="gray.700">
      <Header title="Horários" />

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 44, paddingBottom: 40 }}>
        <BarbershopCard barbershop={barbershop} />

        <Heading color="gray.100" fontSize="lg" mt={6} mb={10}>
          Agenda
        </Heading>

        <AccentCard>
          <HStack justifyContent="space-between" alignItems="center" px={6} h={20}>
            <Text color="white" fontFamily="heading" fontSize="lg">{service.name}</Text>
            <Text color="white" fontFamily="heading" fontSize="md">{formatCurrency(service.price)}</Text>
          </HStack>
        </AccentCard>

        <AccentCard mt={6}>
          <VStack py={5}>
            <HStack justifyContent="center" alignItems="center" mb={4}>
              <IconButton
                icon={<CaretLeft size={26} weight="bold" color={monthOffset === 0 ? colors.gray[400] : colors.white} />}
                isDisabled={monthOffset === 0}
                onPress={() => setMonthOffset(value => value - 1)}
                rounded="full"
                accessibilityLabel="Mês anterior"
              />
              <Heading color="white" fontSize="lg" mx={4} minW={40} textAlign="center">
                {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
              </Heading>
              <IconButton
                icon={
                  <CaretRight
                    size={26}
                    weight="bold"
                    color={monthOffset === MAX_MONTHS_AHEAD ? colors.gray[400] : colors.white}
                  />
                }
                isDisabled={monthOffset === MAX_MONTHS_AHEAD}
                onPress={() => setMonthOffset(value => value + 1)}
                rounded="full"
                accessibilityLabel="Próximo mês"
              />
            </HStack>

            {days.length ? (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
                {days.map(day => {
                  const selected = !!selectedDay && isSameDay(day, selectedDay);
                  return (
                    <SelectableChip
                      key={day.toISOString()}
                      selected={selected}
                      onPress={() => {
                        setSelectedDay(day);
                        setSelectedTime(null);
                      }}
                    >
                      <Text color={selected ? 'gray.700' : 'white'} fontFamily="heading" fontSize="md">
                        {WEEKDAYS_SHORT[day.getDay()]}
                      </Text>
                      <Text color={selected ? 'gray.700' : 'white'} fontSize="md" mt={2}>
                        {String(day.getDate()).padStart(2, '0')}
                      </Text>
                    </SelectableChip>
                  );
                })}
              </ScrollView>
            ) : (
              <Text color="gray.300" textAlign="center">Sem dias de atendimento neste mês.</Text>
            )}
          </VStack>
        </AccentCard>

        <AccentCard mt={3}>
          <Box py={4}>
            {times.length ? (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
                {times.map(time => {
                  const selected = time === selectedTime;
                  return (
                    <SelectableChip key={time} selected={selected} onPress={() => setSelectedTime(time)}>
                      <Text
                        color={selected ? 'gray.700' : 'white'}
                        fontFamily={selected ? 'heading' : 'body'}
                        fontSize="md"
                      >
                        {time}
                      </Text>
                    </SelectableChip>
                  );
                })}
              </ScrollView>
            ) : (
              <Text color="gray.300" textAlign="center">
                {selectedDay ? 'Nenhum horário disponível neste dia.' : 'Escolha um dia.'}
              </Text>
            )}
          </Box>
        </AccentCard>

        <Button mt={12} title="Finalizar Agendamento" isLoading={isLoading} onPress={handleFinish} />
      </ScrollView>
    </VStack>
  );
}
