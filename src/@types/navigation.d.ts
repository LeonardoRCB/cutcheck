export type SignUpData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type RootStackParamList = {
  // Autenticação
  signIn: undefined;
  signUp: undefined;
  signUpBarbershop: SignUpData;

  // Cliente
  clientHome: undefined;
  checkins: { tab?: 'checkins' | 'favorites' } | undefined;
  barbershop: { barbershopId: string };
  schedule: { barbershopId: string; serviceId: string };
  checkinConfirmation: { appointmentId: string };

  // Barbeiro
  barberHome: undefined;
  barberServices: undefined;
  openingHours: undefined;

  // Compartilhadas
  checkinDetails: { appointmentId: string };
  profile: undefined;
  notifications: undefined;
  settings: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
