import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { VStack, Icon, useTheme } from 'native-base';
import { Envelope, Key } from 'phosphor-react-native';
import { useNavigation } from '@react-navigation/native';

import Logo from '../../assets/new_logo2.svg';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { useApp } from '../../contexts/AppContext';
import { useAppToast } from '../../hooks/useAppToast';

export function SignIn() {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { signIn } = useApp();
  const showToast = useAppToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSignIn() {
    if (!email.trim() || !password) {
      return showToast('Informe e-mail e senha.');
    }

    try {
      setIsLoading(true);
      await signIn(email, password);
    } catch (error) {
      setIsLoading(false);
      showToast(error instanceof Error ? error.message : 'Não foi possível entrar.');
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <VStack flex={1} bg="gray.600" alignItems="center" px={8} pt={32}>
          <Logo width={240} height={128} />

          <Input
            w="full"
            mt={24}
            mb={3}
            placeholder="E-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            value={email}
            onChangeText={setEmail}
            InputLeftElement={<Icon as={<Envelope color={colors.gray[300]} />} ml={4} />}
          />
          <Input
            w="full"
            mb={8}
            placeholder="Senha"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            onSubmitEditing={handleSignIn}
            InputLeftElement={<Icon as={<Key color={colors.gray[300]} />} ml={4} />}
          />

          <Button w="full" mb={2} title="Entrar" isLoading={isLoading} onPress={handleSignIn} />
          <Button
            w="full"
            title="Cadastre-se"
            variant="outline"
            isDisabled={isLoading}
            onPress={() => navigation.navigate('signUp')}
          />
        </VStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
