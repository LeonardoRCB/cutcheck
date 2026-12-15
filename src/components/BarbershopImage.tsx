import { Box, Image, useTheme } from 'native-base';
import { Image as ImageIcon } from 'phosphor-react-native';

type Props = {
  uri?: string;
  size?: number;
};

export function BarbershopImage({ uri, size = 20 }: Props) {
  const { colors } = useTheme();

  if (uri) {
    return <Image source={{ uri }} alt="Foto da barbearia" size={size} rounded="lg" />;
  }

  return (
    <Box size={size} rounded="lg" bg="gray.200" alignItems="center" justifyContent="center" overflow="hidden">
      <ImageIcon size={size * 3.6} weight="fill" color={colors.gray[500]} />
    </Box>
  );
}
