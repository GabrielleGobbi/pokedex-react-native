import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { PokemonCard } from '../components/PokemonCard';
import {
  fetchPokemonByNameOrId,
  fetchPokemonList,
  PokemonDetail,
} from '../services/pokeapi';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: HomeScreenProps) {
  const [allPokemons, setAllPokemons] = useState<PokemonDetail[]>([]);
  const [pokemons, setPokemons] = useState<PokemonDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  async function loadInitialList() {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPokemonList(30, 0);
      setAllPokemons(data);
      setPokemons(data);
    } catch {
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadInitialList();
  }, []);

  function handleChangeSearch(text: string) {
    setSearchQuery(text);
    const clean = text.trim().toLowerCase();

    if (!clean) {
      setError(null);
      setPokemons(allPokemons);
      return;
    }

    const filtered = allPokemons.filter(
      (p) => p.name.toLowerCase().includes(clean) || String(p.id) === clean
    );
    setPokemons(filtered);
    setError(null);
  }

  async function handleSubmitSearch() {
    const clean = searchQuery.trim().toLowerCase();
    if (!clean) {
      setPokemons(allPokemons);
      setError(null);
      return;
    }

    if (pokemons.length > 0) return;

    try {
      setLoading(true);
      setError(null);
      const result = await fetchPokemonByNameOrId(clean);
      setPokemons([result]);
    } catch {
      setPokemons([]);
      setError(`Nenhum Pokémon encontrado para "${clean}".`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Pokédex</Text>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color="#E5C04B" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Pokémon..."
          placeholderTextColor="#6E6E85"
          value={searchQuery}
          onChangeText={handleChangeSearch}
          onSubmitEditing={handleSubmitSearch}
          returnKeyType="search"
          autoCapitalize="none"
        />
        {searchQuery.length > 0 ? (
          <TouchableOpacity onPress={() => handleChangeSearch('')}>
            <Ionicons name="close-circle" size={18} color="#6E6E85" />
          </TouchableOpacity>
        ) : null}
      </View>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#E5C04B" />
          <Text style={styles.statusText}>Carregando Pokédex...</Text>
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => {
              setSearchQuery('');
              setError(null);
              setPokemons(allPokemons);
            }}
          >
            <Text style={styles.retryButtonText}>Voltar para a lista</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <PokemonCard
              pokemon={item}
              onPress={() => navigation.navigate('Detail', { pokemon: item })}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D1A',
    paddingHorizontal: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 14,
    marginBottom: 14,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141424',
    borderWidth: 1.5,
    borderColor: '#E5C04B',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 18,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },
  listContent: {
    paddingBottom: 24,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  statusText: {
    marginTop: 12,
    fontSize: 14,
    color: '#A0A0B5',
  },
  errorText: {
    fontSize: 15,
    color: '#FF6B6B',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#E5C04B',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#0D0D1A',
    fontWeight: 'bold',
  },
});