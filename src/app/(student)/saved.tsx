import React from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Radius } from '../../constants/theme';
import { useHostly } from '../../context/HostlyContext';

export default function SavedHostelsScreen() {
  const { approvedHostels, savedIds, compareIds, toggleCompare } = useHostly();

  const savedHostels = approvedHostels.filter((h) => savedIds.includes(h.id));

  const handleToggleCompare = (id: string) => {
    if (!compareIds.includes(id) && compareIds.length >= 3) {
      Alert.alert('Limit Reached', 'You can compare up to 3 hostels at a time.');
      return;
    }
    toggleCompare(id);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Saved Hostels ({savedHostels.length})</Text>
        <Pressable
          style={styles.compareBadge}
          onPress={() => router.push('/(student)/compare')}
        >
          <Text style={styles.compareBadgeText}>
            Compare ({compareIds.length}/3)
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={savedHostels}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="heart-outline" size={34} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No saved hostels yet</Text>
            <Text style={styles.emptySub}>
              Tap Save on any hostel profile to shortlist it here.
            </Text>
          </View>
        }
        renderItem={({ item, index }) => {
          const isSelected = compareIds.includes(item.id);
          return (
            <Pressable
              style={styles.card}
              onPress={() => router.push(`/hostel/${item.id}`)}
            >
              <View style={styles.cardLeft}>
                <Text style={styles.cardTitle}>
                  {index + 1}. {item.name}
                </Text>
                <Text style={styles.cardMeta}>
                  PKR {item.monthlyRent.toLocaleString()}/mo • {item.distanceKm} km • ★{' '}
                  {item.rating.toFixed(1)}
                </Text>
              </View>

              <Pressable
                style={styles.selectBtn}
                onPress={() => handleToggleCompare(item.id)}
                hitSlop={8}
              >
                <Ionicons
                  name={isSelected ? 'checkmark' : 'add'}
                  size={15}
                  color={isSelected ? Colors.primary : Colors.textSecondary}
                />
                <Text
                  style={[
                    styles.selectText,
                    isSelected && styles.selectTextActive,
                  ]}
                >
                  {isSelected ? 'Selected' : 'Select'}
                </Text>
              </Pressable>
            </Pressable>
          );
        }}
      />

      {compareIds.length >= 2 && (
        <View style={styles.footer}>
          <Pressable
            style={styles.compareCta}
            onPress={() => router.push('/(student)/compare')}
          >
            <Text style={styles.compareCtaText}>
              Compare Selected {compareIds.length} Hostels
            </Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  compareBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radius.pill,
  },
  compareBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: 15,
    marginBottom: 12,
  },
  cardLeft: {
    flex: 1,
    marginRight: 10,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cardMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  selectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  selectText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  selectTextActive: {
    color: Colors.primary,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  emptySub: {
    fontSize: 13,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  compareCta: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compareCtaText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
