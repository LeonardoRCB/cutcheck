import { useState } from 'react';
import { Box, Heading, HStack, IconButton, useTheme } from 'native-base';
import { CaretLeft, List } from 'phosphor-react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Logo from '../assets/new_logo2.svg';
import { SideMenu } from './SideMenu';
import { HEADER_PADDING, HEADER_ROW_HEIGHT, useHeaderHeight } from './headerLayout';

type Props = {
  title?: string;
  /** Mostra o logo no lugar do título (telas iniciais). */
  showLogo?: boolean;
  showBack?: boolean;
  showMenu?: boolean;
};

export function Header({ title, showLogo = false, showBack = true, showMenu = true }: Props) {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [menuOpen, setMenuOpen] = useState(false);

  const canGoBack = showBack && !showLogo && navigation.canGoBack();
  const headerHeight = useHeaderHeight();

  return (
    <Box bg="gray.600" pt={`${insets.top + HEADER_PADDING}px`} pb={`${HEADER_PADDING}px`} px={4}>
      <HStack h={`${HEADER_ROW_HEIGHT}px`} alignItems="center" justifyContent="space-between">
        {showLogo ? (
          <Logo width={120} height={64} />
        ) : (
          <Box w={12}>
            {canGoBack && (
              <IconButton
                icon={<CaretLeft size={28} weight="bold" color={colors.gray[300]} />}
                onPress={navigation.goBack}
                accessibilityLabel="Voltar"
                _pressed={{ bg: 'gray.500' }}
                rounded="full"
              />
            )}
          </Box>
        )}

        {!showLogo && (
          <Heading color="gray.100" fontSize="lg" textAlign="center" flex={1} numberOfLines={1}>
            {title}
          </Heading>
        )}

        <Box w={12} alignItems="flex-end">
          {showMenu && (
            <IconButton
              icon={<List size={34} weight="bold" color={colors.gray[300]} />}
              onPress={() => setMenuOpen(true)}
              accessibilityLabel="Abrir menu"
              _pressed={{ bg: 'gray.500' }}
              rounded="full"
            />
          )}
        </Box>
      </HStack>

      {showMenu && (
        <SideMenu visible={menuOpen} onClose={() => setMenuOpen(false)} headerHeight={headerHeight} />
      )}
    </Box>
  );
}
