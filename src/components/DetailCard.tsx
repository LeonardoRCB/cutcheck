import { ElementType, ReactNode } from 'react';
import { Box, HStack, Text, VStack, useTheme } from 'native-base';
import { IconProps } from 'phosphor-react-native';

type Props = {
  title: string;
  icon: ElementType<IconProps>;
  footer?: string;
  children?: ReactNode;
};

/** Cartão das telas de check-in ("CHECK-IN Nº ...", "AVISO DE CANCELAMENTO"). */
export function DetailCard({ title, icon: Icon, footer, children }: Props) {
  const { colors } = useTheme();

  return (
    <VStack bg="gray.500" rounded="sm" px={5} py={4}>
      <HStack alignItems="center" mb={3}>
        <Icon size={24} color={colors.green[700]} />
        <Text ml={2} color="gray.100" fontSize="sm" textTransform="uppercase">
          {title}
        </Text>
      </HStack>

      {children}

      {!!footer && (
        <Box borderTopWidth={1} borderTopColor="gray.400" mt={3} pt={3}>
          <Text color="gray.300" fontSize="sm">{footer}</Text>
        </Box>
      )}
    </VStack>
  );
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <HStack justifyContent="space-between" py={1.5}>
      <Text color="gray.200" fontSize="md">{label}</Text>
      <Text color="gray.200" fontSize="md" textAlign="right" flexShrink={1} ml={4}>{value}</Text>
    </HStack>
  );
}
