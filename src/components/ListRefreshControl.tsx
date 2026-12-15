import { useCallback, useState } from 'react';
import { RefreshControl, RefreshControlProps } from 'react-native';
import { useTheme } from 'native-base';

import { useApp } from '../contexts/AppContext';

/**
 * Puxar para baixo no topo da lista recarrega os dados do app.
 * Uso: <FlatList refreshControl={<ListRefreshControl />} ... />
 *
 * Funciona no Android e no iOS. No navegador não existe esse gesto.
 *
 * As props recebidas precisam ser repassadas: no Android a lista entrega o próprio
 * conteúdo (children e style) para este componente renderizar.
 */
export function ListRefreshControl(props: Partial<RefreshControlProps>) {
  const { colors } = useTheme();
  const { refresh } = useApp();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refresh();
    } finally {
      setRefreshing(false);
    }
  }, [refresh]);

  return (
    <RefreshControl
      {...props}
      refreshing={refreshing}
      onRefresh={handleRefresh}
      tintColor={colors.secondary[700]}
      colors={[colors.secondary[700]]}
      progressBackgroundColor={colors.gray[500]}
    />
  );
}
