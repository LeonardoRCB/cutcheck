import { ScrollView } from 'react-native';
import { Heading, VStack } from 'native-base';
import { Storefront, User } from 'phosphor-react-native';

import { Header } from '../../components/Header';
import { DetailCard, InfoRow } from '../../components/DetailCard';
import { useApp } from '../../contexts/AppContext';

export function Profile() {
  const { user, myBarbershop } = useApp();

  return (
    <VStack flex={1} bg="gray.700">
      <Header title="Perfil" />

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 36, paddingBottom: 40 }}>
        <Heading color="gray.100" fontSize="lg" mb={7}>
          Meus dados
        </Heading>

        <DetailCard title={user?.role === 'barber' ? 'Responsável' : 'Cliente'} icon={User}>
          <InfoRow label="Nome" value={`${user?.firstName ?? ''} ${user?.lastName ?? ''}`} />
          <InfoRow label="E-mail" value={user?.email ?? ''} />
        </DetailCard>

        {myBarbershop && (
          <VStack mt={6}>
            <DetailCard title="Barbearia" icon={Storefront}>
              <InfoRow label="Nome" value={myBarbershop.name} />
              <InfoRow label="Telefone" value={myBarbershop.phone} />
              <InfoRow label="E-mail" value={myBarbershop.email} />
              <InfoRow label="Endereço" value={myBarbershop.address} />
              <InfoRow label="Cidade" value={`${myBarbershop.city}, ${myBarbershop.state}`} />
            </DetailCard>
          </VStack>
        )}
      </ScrollView>
    </VStack>
  );
}
