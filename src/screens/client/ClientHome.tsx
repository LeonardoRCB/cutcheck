import { useMemo, useState } from 'react';
import { FlatList } from 'react-native';
import { Box, HStack, VStack } from 'native-base';
import { useNavigation } from '@react-navigation/native';

import { Header } from '../../components/Header';
import { TabButton } from '../../components/TabButton';
import { SearchInput } from '../../components/SearchInput';
import { BarbershopCard } from '../../components/BarbershopCard';
import { EmptyState } from '../../components/EmptyState';
import { ListRefreshControl } from '../../components/ListRefreshControl';
import { useApp } from '../../contexts/AppContext';
import { matchesSearch } from '../../utils/format';

/** Início do cliente. Cabeçalho, abas e busca ficam fixos; só a lista rola, e puxar para baixo atualiza. */
export function ClientHome() {
  const navigation = useNavigation();
  const { barbershops, isFavorite, toggleFavorite } = useApp();
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () => barbershops.filter(item => (
      !search.trim() || [item.name, item.address, item.city].some(text => matchesSearch(text, search))
    )),
    [barbershops, search],
  );

  return (
    <VStack flex={1} bg="gray.700">
      <Header showLogo />

      <VStack px={6} pt={12}>
        <HStack space={3} mb={12}>
          <TabButton title="Check-ins" onPress={() => navigation.navigate('checkins', { tab: 'checkins' })} />
          <TabButton title="Favoritos" onPress={() => navigation.navigate('checkins', { tab: 'favorites' })} />
        </HStack>

        <SearchInput value={search} onChangeText={setSearch} mb={10} />
      </VStack>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
        ItemSeparatorComponent={() => <Box h={3} />}
        keyboardShouldPersistTaps="handled"
        refreshControl={<ListRefreshControl />}
        renderItem={({ item }) => (
          <BarbershopCard
            barbershop={item}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(item.id)}
            onPress={() => navigation.navigate('barbershop', { barbershopId: item.id })}
          />
        )}
        ListEmptyComponent={<EmptyState message="Nenhuma barbearia encontrada" />}
      />
    </VStack>
  );
}
