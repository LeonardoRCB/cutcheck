import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { VStack, Icon, useTheme } from 'native-base';
import { Envelope, Key, User } from 'phosphor-react-native';
import { useNavigation } from '@react-navigation/native';

import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Checkbox } from '../../components/Checkbox';
import { useApp } from '../../contexts/AppContext';
import { useAppToast } from '../../hooks/useAppToast';
import { isValidEmail } from '../../utils/format';

export function SignUp() {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { signUpClient, isEmailTaken } = useApp();
  const showToast = useAppToast();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isBarbershop, setIsBarbershop] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const icon = (IconComponent: typeof User) => (
    <Icon as={<IconComponent color={colors.gray[300]} />} ml={4} />
  );

  function validate() {
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password) {
      return 'Preencha todos os campos.';
    }
    if (!isValidEmail(email)) return 'Informe um e-mail válido.';
    if (isEmailTaken(email)) return 'Este e-mail já está cadastrado.';
    if (password.length < 6) return 'A senha precisa ter pelo menos 6 caracteres.';
    if (password !== confirmPassword) return 'As senhas não conferem.';
    return null;
  }

  async function handleSignUp() {
    const error = validate();
    if (error) return showToast(error);

    const data = { firstName: firstName.trim(), lastName: lastName.trim(), email: email.trim(), password };

    if (isBarbershop) {
      return navigation.navigate('signUpBarbershop', data);
    }

    try {
      setIsLoading(true);
      await signUpClient(data);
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
            <Input placeholder="Nome" value={firstName} onChangeText={setFirstName} InputLeftElement={icon(User)} />
            <Input placeholder="Sobrenome" value={lastName} onChangeText={setLastName} InputLeftElement={icon(User)} />
            <Input
              placeholder="E-mail"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              InputLeftElement={icon(Envelope)}
            />
            <Input
              placeholder="Senha"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              InputLeftElement={icon(Key)}
            />
            <Input
              placeholder="Confirmar Senha"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              InputLeftElement={icon(Key)}
            />

            <VStack mt={4} mb={5}>
              <Checkbox label="Cadastrar-se como barbearia?" checked={isBarbershop} onChange={setIsBarbershop} />
            </VStack>

            <Button
              title={isBarbershop ? 'Continuar' : 'Cadastre-se'}
              isLoading={isLoading}
              onPress={handleSignUp}
            />
          </VStack>
        </ScrollView>
      </KeyboardAvoidingView>
    </VStack>
  );
}
