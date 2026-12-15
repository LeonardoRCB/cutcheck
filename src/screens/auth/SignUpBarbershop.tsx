import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { VStack, Icon, useTheme } from 'native-base';
import { Buildings, Envelope, GlobeHemisphereWest, House, Phone, Storefront } from 'phosphor-react-native';
import { RouteProp, useRoute } from '@react-navigation/native';

import { RootStackParamList } from '../../@types/navigation';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useApp } from '../../contexts/AppContext';
import { useAppToast } from '../../hooks/useAppToast';
import { isValidEmail } from '../../utils/format';

/** Segundo passo do cadastro quando "Cadastrar-se como barbearia?" está marcado. */
export function SignUpBarbershop() {
  const { colors } = useTheme();
  const { params: userData } = useRoute<RouteProp<RootStackParamList, 'signUpBarbershop'>>();
  const { signUpBarber } = useApp();
  const showToast = useAppToast();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(userData.email);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const icon = (IconComponent: typeof House) => (
    <Icon as={<IconComponent color={colors.gray[300]} />} ml={4} />
  );

  async function handleSignUp() {
    if (![name, phone, email, address, city, state].every(value => value.trim())) {
      return showToast('Preencha todos os campos.');
    }
    if (!isValidEmail(email)) return showToast('Informe um e-mail válido.');

    try {
      setIsLoading(true);
      await signUpBarber(userData, {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        city: city.trim(),
        state: state.trim().toUpperCase(),
      });
    } catch (err) {
      setIsLoading(false);
      showToast(err instanceof Error ? err.message : 'Não foi possível concluir o cadastro.');
    }
  }

  return (
    <VStack flex={1} bg="gray.600">
      <Header title="Cadastre-se" showMenu={false} />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <VStack flex={1} px={8} pt={12} pb={8} space={3}>
            <Input placeholder="Nome da Barbearia" value={name} onChangeText={setName} InputLeftElement={icon(Buildings)} />
            <Input
              placeholder="Telefone"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              InputLeftElement={icon(Phone)}
            />
            <Input
              placeholder="E-mail"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              InputLeftElement={icon(Envelope)}
            />
            <Input placeholder="Endereço" value={address} onChangeText={setAddress} InputLeftElement={icon(House)} />
            <Input placeholder="Cidade" value={city} onChangeText={setCity} InputLeftElement={icon(Storefront)} />
            <Input
              placeholder="Estado"
              autoCapitalize="characters"
              maxLength={2}
              value={state}
              onChangeText={setState}
              InputLeftElement={icon(GlobeHemisphereWest)}
            />

            <Button mt={16} title="Cadastre-se" isLoading={isLoading} onPress={handleSignUp} />
          </VStack>
        </ScrollView>
      </KeyboardAvoidingView>
    </VStack>
  );
}
