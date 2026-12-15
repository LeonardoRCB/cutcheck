import { useSafeAreaInsets } from 'react-native-safe-area-context';

/** Altura da faixa do cabeçalho abaixo da barra de status. */
export const HEADER_ROW_HEIGHT = 68;
/** Espaço igual acima e abaixo da faixa, para o conteúdo ficar centralizado. */
export const HEADER_PADDING = 10;

export function useHeaderHeight() {
  const insets = useSafeAreaInsets();
  return insets.top + HEADER_PADDING * 2 + HEADER_ROW_HEIGHT;
}
