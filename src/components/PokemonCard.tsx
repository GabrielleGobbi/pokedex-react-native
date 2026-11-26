import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { PokemonDetail, TYPE_COLORS } from '../services/pokeapi';

interface PokemonCardProps {
  pokemon: PokemonDetail;
  onPress: () => void;
}

export function PokemonCard({ pokemon, onPress }: PokemonCardProps) {
  const mainType = pokemon.types[0] || 'normal';
  const typeColor = TYPE_COLORS[mainType] || '#A8A878';
  const formattedTypes = pokemon.types
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
    .join('/');

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.imageBox, { backgroundColor: `${typeColor}22` }]}>
        {pokemon.image ? (
          <Image source={{ uri: pokemon.image }} style={styles.image} resizeMode="contain" />
        ) : null}
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {pokemon.name}
        </Text>
        <View
          style={[
            styles.typeBadge,
            { borderColor: typeColor, backgroundColor: `${typeColor}1F` },
          ]}
        >
          <Text style={[styles.typeText, { color: typeColor }]}>{formattedTypes}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#181828',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#26263A',
    padding: 12,
    marginBottom: 12,
    gap: 14,
  },
  imageBox: {
    width: 60,
    height: 60,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 52,
    height: 52,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    gap: 6,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  typeBadge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600',
  },
});