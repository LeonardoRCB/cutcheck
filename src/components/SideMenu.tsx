import { useState } from 'react';
import { Modal as RNModal } from 'react-native';
import { Box, HStack, IconButton, Pressable, Text, VStack, useTheme } from 'native-base';
import { List } from 'phosphor-react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RootStackParamList } from '../@types/navigation';
import { useApp } from '../contexts/AppContext';
import { Button } from './Button';
import { ConfirmDialog } from './ConfirmDialog';
import { HEADER_PADDING, HEADER_ROW_HEIGHT } from './headerLayout';

type Props = {
  visible: boolean;
  onClose: () => void;
  headerHeight: number;
};

type MenuRoute = 'barberServices' | 'openingHours' | 'profile' | 'notifications' | 'settings';

const COMMON_ITEMS: { label: string; route: MenuRoute }[] = [
  { label: 'Perfil', route: 'profile' },
  { label: 'Notificações', route: 'notifications' },
  { label: 'Configurações', route: 'settings' },
];

const BARBER_ITEMS: { label: string; route: MenuRoute }[] = [
  { label: 'Serviços', route: 'barberServices' },
  { label: 'Horário de atendimento', route: 'openingHours' },
];

/** Menu lateral que abre pelo ícone de três linhas do cabeçalho. */
export function SideMenu({ visible, onClose, headerHeight }: Props) {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { user, signOut } = useApp();
  const [confirmVisible, setConfirmVisible] = useState(false);

  const items = user?.role === 'barber' ? [...BARBER_ITEMS, ...COMMON_ITEMS] : COMMON_ITEMS;

  function handleNavigate(route: keyof RootStackParamList) {
    onClose();
    navigation.navigate(route as never);
  }

  function handleSignOut() {
    setConfirmVisible(false);
    onClose();
    signOut();
  }

  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      {/* Faixa do cabeçalho: continua visível e o ícone fica roxo enquanto o menu está aberto */}
      <Pressable h={`${headerHeight}px`} onPress={onClose} accessibilityLabel="Fechar menu">
        <HStack flex={1} justifyContent="flex-end" alignItems="flex-end" px={4} pb={`${HEADER_PADDING}px`}>
          <Box h={`${HEADER_ROW_HEIGHT}px`} justifyContent="center">
            <IconButton
              icon={<List size={34} weight="bold" color={colors.primary[700]} />}
              onPress={onClose}
              rounded="full"
            />
          </Box>
        </HStack>
      </Pressable>

      <HStack flex={1}>
        <Pressable w="30%" bg="rgba(0,0,0,0.45)" onPress={onClose} />

        <VStack flex={1} bg="gray.600" px={3} pt={5} pb={`${insets.bottom + 24}px`} justifyContent="space-between">
          <VStack space={3}>
            {items.map(item => (
              <Pressable
                key={item.route}
                h={14}
                bg="gray.500"
                rounded="sm"
                alignItems="center"
                justifyContent="center"
                _pressed={{ bg: 'gray.400' }}
                onPress={() => handleNavigate(item.route)}
              >
                <Text color="white" fontFamily="heading" fontSize="md">{item.label}</Text>
              </Pressable>
            ))}
          </VStack>

          <Button title="Sair" variant="purple" onPress={() => setConfirmVisible(true)} />
        </VStack>
      </HStack>

      <ConfirmDialog
        visible={confirmVisible}
        title="Deseja sair?"
        color="purple"
        onConfirm={handleSignOut}
        onCancel={() => setConfirmVisible(false)}
      />
    </RNModal>
  );
}
