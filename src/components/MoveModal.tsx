import React from 'react';
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MoveDetail } from '../services/pokeapi';

interface MoveModalProps {
  visible: boolean;
  move: MoveDetail | null;
  loading: boolean;
  onClose: () => void;
}

export function MoveModal({ visible, move, loading, onClose }: MoveModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.topRow}>
            <TouchableOpacity style={styles.closeCircle} onPress={onClose} activeOpacity={0.8}>
              <Ionicons name="close" size={18} color="#E5C04B" />
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator size="large" color="#E5C04B" style={styles.loader} />
          ) : move ? (
            <>
              <Text style={styles.title}>{move.name.replace(/-/g, ' ')}</Text>

              <View style={styles.statsRow}>
                <View style={styles.statCard}>
                  <Text style={styles.statLabel}>Power</Text>
                  <Text style={styles.statValue}>{move.power ?? '-'}</Text>
                </View>

                <View style={styles.statCard}>
                  <Text style={styles.statLabel}>Accuracy</Text>
                  <Text style={styles.statValue}>
                    {move.accuracy ? `${move.accuracy}%` : '-'}
                  </Text>
                </View>
              </View>

              <View style={styles.descriptionCard}>
                <Text style={styles.statLabel}>Description</Text>
                <Text style={styles.effectText}>{move.effect}</Text>
              </View>
            </>
          ) : (
            <Text style={styles.effectText}>Não foi possível carregar os detalhes do golpe.</Text>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 5, 12, 0.78)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    width: '100%',
    backgroundColor: '#161626',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E5C04B',
    padding: 20,
  },
  topRow: {
    alignItems: 'flex-end',
    marginBottom: 4,
  },
  closeCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.2,
    borderColor: '#E5C04B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loader: {
    marginVertical: 36,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#E5C04B',
    textTransform: 'capitalize',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#11111F',
    borderWidth: 1,
    borderColor: '#26263A',
    borderRadius: 10,
    padding: 14,
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8EA8',
    marginBottom: 6,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E5C04B',
  },
  descriptionCard: {
    backgroundColor: '#11111F',
    borderWidth: 1,
    borderColor: '#26263A',
    borderRadius: 10,
    padding: 14,
  },
  effectText: {
    fontSize: 13,
    color: '#E2E2F0',
    lineHeight: 20,
  },
});