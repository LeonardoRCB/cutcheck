import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';

import { Appointment, Barbershop, OpeningHours, Service, User } from '../@types/models';
import { SignUpData } from '../@types/navigation';
import {
  DEFAULT_OPENING_HOURS,
  seedAppointments,
  seedBarbershops,
  seedFavorites,
  seedServices,
  seedUsers,
} from '../services/mockData';

/**
 * Estado global do app com dados em memória.
 * Quando o backend existir, só a implementação destas funções muda:
 * as telas continuam usando o mesmo hook `useApp()`.
 */

export type BarbershopData = Pick<Barbershop, 'name' | 'phone' | 'email' | 'address' | 'city' | 'state'>;

type AppContextData = {
  user: User | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
  signUpClient: (data: SignUpData) => Promise<void>;
  signUpBarber: (data: SignUpData, barbershop: BarbershopData) => Promise<void>;
  isEmailTaken: (email: string) => boolean;

  barbershops: Barbershop[];
  myBarbershop: Barbershop | undefined;
  getBarbershop: (id: string) => Barbershop | undefined;
  updateOpeningHours: (hours: OpeningHours) => void;

  getServices: (barbershopId: string) => Service[];
  getService: (id: string) => Service | undefined;
  addService: (name: string, price: number) => void;
  removeService: (id: string) => void;

  appointments: Appointment[];
  myAppointments: Appointment[];
  getAppointment: (id: string) => Appointment | undefined;
  createAppointment: (data: { barbershopId: string; serviceId: string; date: Date }) => Promise<Appointment>;
  cancelAppointment: (id: string, reason: string) => Promise<void>;

  getUser: (id: string) => User | undefined;

  /** Busca de novo agendamentos e barbearias (puxar a lista para baixo). */
  refresh: () => Promise<void>;

  isFavorite: (barbershopId: string) => boolean;
  toggleFavorite: (barbershopId: string) => void;
};

const AppContext = createContext({} as AppContextData);

const wait = (ms = 600) => new Promise(resolve => setTimeout(resolve, ms));
const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function AppProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState(seedUsers);
  const [barbershops, setBarbershops] = useState(seedBarbershops);
  const [services, setServices] = useState(seedServices);
  const [appointments, setAppointments] = useState(seedAppointments);
  const [favorites, setFavorites] = useState(seedFavorites);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  const user = users.find(item => item.id === currentUserId) ?? null;
  const myBarbershop = barbershops.find(item => item.id === user?.barbershopId);

  const isEmailTaken = useCallback(
    (email: string) => users.some(item => item.email.toLowerCase() === email.trim().toLowerCase()),
    [users],
  );

  const signIn = useCallback(async (email: string, password: string) => {
    await wait();
    const found = users.find(item => item.email.toLowerCase() === email.trim().toLowerCase());
    if (!found || found.password !== password) {
      throw new Error('E-mail ou senha inválidos.');
    }
    setCurrentUserId(found.id);
  }, [users]);

  const signOut = useCallback(() => setCurrentUserId(null), []);

  const signUpClient = useCallback(async (data: SignUpData) => {
    await wait();
    if (isEmailTaken(data.email)) throw new Error('Este e-mail já está cadastrado.');
    const created: User = { id: newId('u'), ...data, email: data.email.trim(), role: 'client' };
    setUsers(prev => [...prev, created]);
    setCurrentUserId(created.id);
  }, [isEmailTaken]);

  const signUpBarber = useCallback(async (data: SignUpData, shopData: BarbershopData) => {
    await wait();
    if (isEmailTaken(data.email)) throw new Error('Este e-mail já está cadastrado.');
    const userId = newId('u');
    const barbershopId = newId('b');
    setBarbershops(prev => [
      ...prev,
      { id: barbershopId, ownerId: userId, ...shopData, openingHours: DEFAULT_OPENING_HOURS },
    ]);
    setUsers(prev => [
      ...prev,
      { id: userId, ...data, email: data.email.trim(), role: 'barber', barbershopId },
    ]);
    setCurrentUserId(userId);
  }, [isEmailTaken]);

  const getBarbershop = useCallback((id: string) => barbershops.find(item => item.id === id), [barbershops]);

  const updateOpeningHours = useCallback((hours: OpeningHours) => {
    if (!user?.barbershopId) return;
    setBarbershops(prev => prev.map(item => (
      item.id === user.barbershopId ? { ...item, openingHours: hours } : item
    )));
  }, [user]);

  const getServices = useCallback(
    (barbershopId: string) => services.filter(item => item.barbershopId === barbershopId),
    [services],
  );
  const getService = useCallback((id: string) => services.find(item => item.id === id), [services]);

  const addService = useCallback((name: string, price: number) => {
    if (!user?.barbershopId) return;
    const barbershopId = user.barbershopId;
    setServices(prev => [{ id: newId('s'), barbershopId, name: name.trim(), price }, ...prev]);
  }, [user]);

  const removeService = useCallback((id: string) => {
    setServices(prev => prev.filter(item => item.id !== id));
  }, []);

  const myAppointments = useMemo(() => {
    if (!user) return [];
    const mine = appointments.filter(item => (
      user.role === 'client' ? item.clientId === user.id : item.barbershopId === user.barbershopId
    ));
    return mine.sort((a, b) => a.date.localeCompare(b.date));
  }, [appointments, user]);

  const getAppointment = useCallback((id: string) => appointments.find(item => item.id === id), [appointments]);

  const createAppointment = useCallback(async (data: { barbershopId: string; serviceId: string; date: Date }) => {
    if (!user) throw new Error('Faça login para agendar.');
    await wait();
    const taken = appointments.some(item => (
      item.status === 'scheduled' &&
      item.barbershopId === data.barbershopId &&
      new Date(item.date).getTime() === data.date.getTime()
    ));
    if (taken) throw new Error('Este horário acabou de ser reservado. Escolha outro.');

    const created: Appointment = {
      id: newId('a'),
      number: appointments.reduce((max, item) => Math.max(max, item.number), 1000) + 1,
      clientId: user.id,
      barbershopId: data.barbershopId,
      serviceId: data.serviceId,
      date: data.date.toISOString(),
      createdAt: new Date().toISOString(),
      status: 'scheduled',
    };
    setAppointments(prev => [...prev, created]);
    return created;
  }, [appointments, user]);

  const cancelAppointment = useCallback(async (id: string, reason: string) => {
    if (!user) return;
    await wait();
    setAppointments(prev => prev.map(item => (
      item.id === id
        ? {
          ...item,
          status: 'canceled',
          cancellation: { by: user.role, reason: reason.trim(), at: new Date().toISOString() },
        }
        : item
    )));
  }, [user]);

  const refresh = useCallback(async () => {
    // Sem backend ainda: só simula o tempo de uma requisição.
    // Com a API, aqui entram as chamadas que recarregam barbearias, serviços e agendamentos.
    await wait(1000);
  }, []);

  const getUser = useCallback((id: string) => users.find(item => item.id === id), [users]);

  const isFavorite = useCallback(
    (barbershopId: string) => !!user && (favorites[user.id] ?? []).includes(barbershopId),
    [favorites, user],
  );

  const toggleFavorite = useCallback((barbershopId: string) => {
    if (!user) return;
    setFavorites(prev => {
      const current = prev[user.id] ?? [];
      const next = current.includes(barbershopId)
        ? current.filter(id => id !== barbershopId)
        : [...current, barbershopId];
      return { ...prev, [user.id]: next };
    });
  }, [user]);

  return (
    <AppContext.Provider
      value={{
        user,
        signIn,
        signOut,
        signUpClient,
        signUpBarber,
        isEmailTaken,
        barbershops,
        myBarbershop,
        getBarbershop,
        updateOpeningHours,
        getServices,
        getService,
        addService,
        removeService,
        appointments,
        myAppointments,
        getAppointment,
        createAppointment,
        cancelAppointment,
        getUser,
        refresh,
        isFavorite,
        toggleFavorite,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
