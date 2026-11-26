import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { MoveModal } from '../components/MoveModal';
import { fetchMoveDetail, MoveDetail, TYPE_COLORS } from '../services/pokeapi';

type DetailScreenProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export function DetailScreen({ route, navigation }: DetailScreenProps) {
  const { pokemon } = route.params;
  const mainType = pokemon.types[0] || 'normal';
  const themeColor = TYPE_COLORS[mainType] || '#E5C04B';
  const formattedTypes = pokemon.types
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
    .join('/');

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedMove, setSelectedMove] = useState<MoveDetail | null>(null);
  const [loadingMove, setLoadingMove] = useState(false);

  async function handleOpenMove(url: string) {
    setModalVisible(true);
    setLoadingMove(true);
    setSelectedMove(null);

    try {
      const data = await fetchMoveDetail(url);
      setSelectedMove(data);
    } catch {
      setSelectedMove(null);
    } finally {
      setLoadingMove(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={14} color="#E5C04B" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <LinearGradient
          colors={[`${themeColor}40`, `${themeColor}14`, '#0D0D1A']}
          locations={[0, 0.6, 1]}
          style={styles.heroBox}
        >
          {pokemon.image ? (
            <Image source={{ uri: pokemon.image }} style={styles.image} resizeMode="contain" />
          ) : null}
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.profileCard}>
            <Text style={styles.name}>{pokemon.name}</Text>
            <View
              style={[
                styles.typeBadge,
                { borderColor: themeColor, backgroundColor: `${themeColor}1F` },
              ]}
            >
              <Text style={[styles.typeText, { color: themeColor }]}>{formattedTypes}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Special Moves</Text>

          <View style={styles.movesList}>
            {pokemon.moves.map((move) => (
              <TouchableOpacity
                key={move.name}
                style={styles.moveCard}
                onPress={() => handleOpenMove(move.url)}
                activeOpacity={0.75}
              >
                <Text style={styles.moveName}>{move.name.replace(/-/g, ' ')}</Text>
                <Ionicons name="chevron-forward" size={16} color="#E5C04B" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <MoveModal
        visible={modalVisible}
        move={selectedMove}
        loading={loadingMove}
        onClose={() => setModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D1A',
  },
  topBar: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#181828',
    borderWidth: 1,
    borderColor: '#26263A',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 6,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  scrollContent: {
    paddingBottom: 28,
  },
  heroBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 18,
    paddingBottom: 14,
  },
  image: {
    width: 155,
    height: 155,
  },
  content: {
    paddingHorizontal: 16,
  },
  profileCard: {
    backgroundColor: '#161626',
    borderWidth: 1,
    borderColor: '#26263A',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 20,
    gap: 8,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  typeBadge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 12,
  },
  movesList: {
    gap: 10,
  },
  moveCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#161626',
    borderWidth: 1,
    borderColor: '#26263A',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  moveName: {
    color: '#E6E6F2',
    fontSize: 13,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
});