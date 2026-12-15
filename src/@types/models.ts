export type Role = 'client' | 'barber';

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: Role;
  barbershopId?: string;
};

export type OpeningHours = {
  /** Dias da semana em que a barbearia atende (0 = domingo ... 6 = sábado). */
  weekdays: number[];
  /** Horário de abertura no formato HH:mm. */
  start: string;
  /** Horário de fechamento no formato HH:mm. */
  end: string;
  /** Intervalo entre um horário e outro, em minutos. */
  intervalMinutes: number;
};

export type Barbershop = {
  id: string;
  ownerId: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  imageUrl?: string;
  openingHours: OpeningHours;
};

export type Service = {
  id: string;
  barbershopId: string;
  name: string;
  price: number;
};

export type Cancellation = {
  by: Role;
  reason: string;
  at: string;
};

export type AppointmentStatus = 'scheduled' | 'canceled';

export type Appointment = {
  id: string;
  number: number;
  clientId: string;
  barbershopId: string;
  serviceId: string;
  /** Data e hora do atendimento (ISO). */
  date: string;
  /** Data e hora em que o agendamento foi feito (ISO). */
  createdAt: string;
  status: AppointmentStatus;
  cancellation?: Cancellation;
};
