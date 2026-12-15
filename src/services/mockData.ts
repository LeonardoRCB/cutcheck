import { Appointment, Barbershop, OpeningHours, Service, User } from '../@types/models';

/**
 * Dados de exemplo usados enquanto o app ainda não tem backend.
 * Tudo fica em memória e volta ao estado inicial quando o app reinicia.
 *
 * Contas de teste (senha 123456):
 *  - cliente@cutcheck.com   -> cliente
 *  - barbearia@cutcheck.com -> dono da Barbearia João
 */

export const DEFAULT_OPENING_HOURS: OpeningHours = {
  weekdays: [1, 2, 3, 4, 5, 6],
  start: '09:00',
  end: '19:00',
  intervalMinutes: 30,
};

export const seedUsers: User[] = [
  {
    id: 'u-client',
    firstName: 'Netinho',
    lastName: 'Leite',
    email: 'cliente@cutcheck.com',
    password: '123456',
    role: 'client',
  },
  {
    id: 'u-barber',
    firstName: 'João',
    lastName: 'Silva',
    email: 'barbearia@cutcheck.com',
    password: '123456',
    role: 'barber',
    barbershopId: 'b-joao',
  },
];

const shop = (
  id: string,
  name: string,
  address: string,
  phone: string,
  ownerId = `owner-${id}`,
): Barbershop => ({
  id,
  ownerId,
  name,
  phone,
  email: `contato@${id.replace('b-', '')}.com.br`,
  address,
  city: 'Itapetininga',
  state: 'SP',
  openingHours: DEFAULT_OPENING_HOURS,
});

export const seedBarbershops: Barbershop[] = [
  shop('b-joao', 'Barbearia João', 'Rua Abílio Fontes, 43, Vila Regina', '(15) 99999-0001', 'u-barber'),
  shop('b-navalha', 'Navalha de Ouro', 'Rua Campos Salles, 210, Centro', '(15) 99999-0002'),
  shop('b-barbacia', 'Barba & Cia', 'Av. Peixoto Gomide, 1020, Jardim Paulista', '(15) 99999-0003'),
  shop('b-cortefino', 'Studio Corte Fino', 'Rua Prudente de Moraes, 88, Vila Nova', '(15) 99999-0004'),
  shop('b-dombigode', 'Dom Bigode', 'Rua Monsenhor Soares, 512, Centro', '(15) 99999-0005'),
];

const DEFAULT_SERVICES: [string, number][] = [
  ['Corte simples', 20],
  ['Corte Navalhado', 30],
  ['Corte + Barba', 35],
  ['Barba', 15],
  ['Dia do noivo', 120],
];

export const seedServices: Service[] = seedBarbershops.flatMap(barbershop =>
  DEFAULT_SERVICES.map(([name, price], index) => ({
    id: `${barbershop.id}-s${index + 1}`,
    barbershopId: barbershop.id,
    name,
    price,
  })),
);

/** Próximo dia de atendimento às 12:00, para a lista não começar vazia. */
function nextOpenDayAtNoon() {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  do {
    date.setDate(date.getDate() + 1);
  } while (!DEFAULT_OPENING_HOURS.weekdays.includes(date.getDay()));
  return date;
}

export const seedAppointments: Appointment[] = [
  {
    id: 'a-1',
    number: 1024,
    clientId: 'u-client',
    barbershopId: 'b-joao',
    serviceId: 'b-joao-s1',
    date: nextOpenDayAtNoon().toISOString(),
    createdAt: new Date().toISOString(),
    status: 'scheduled',
  },
];

export const seedFavorites: Record<string, string[]> = {
  'u-client': ['b-joao'],
};
