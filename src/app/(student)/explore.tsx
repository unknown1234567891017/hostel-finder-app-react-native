import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { HostelCard } from '../../components/HostelCard';
import { Colors, Radius } from '../../constants/theme';
import { useHostly } from '../../context/HostlyContext';

type SortMode = 'Nearest' | 'Lowest Rent' | 'Top Rated';
const RADIUS_OPTIONS = [5, 3, 1];

export default function HomeSearchMapScreen() {
  const { getFilteredHostels, filters, activeFilterCount, user } = useHostly();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('Nearest');
  const [radiusIndex, setRadiusIndex] = useState(0);
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);

  const radiusKm = RADIUS_OPTIONS[radiusIndex];

  const hostels = useMemo(() => {
    const base = getFilteredHostels(filters, searchQuery).filter(
      (h) => h.distanceKm <= radiusKm
    );
    const sorted = [...base];
    if (sortMode === 'Nearest') {
      sorted.sort((a, b) => a.distanceKm - b.distanceKm);
    } else if (sortMode === 'Lowest Rent') {
      sorted.sort((a, b) => a.monthlyRent - b.monthlyRent);
    } else {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [getFilteredHostels, filters, searchQuery, radiusKm, sortMode]);

  const cycleSort = () => {
    const order: SortMode[] = ['Nearest', 'Lowest Rent', 'Top Rated'];
    setSortMode(order[(order.indexOf(sortMode) + 1) % order.length]);
  };

  const cycleRadius = () => {
    setRadiusIndex((prev) => (prev + 1) % RADIUS_OPTIONS.length);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.nearCampus}>NEAR CAMPUS</Text>
          <Text style={styles.campusTitle}>
            {user?.campus?.includes('UCP') ? 'UCP, Johar Town Lahore' : user?.campus || 'UCP, Johar Town Lahore'}
          </Text>
        </View>
        <Pressable style={styles.radiusPill} onPress={cycleRadius}>
          <Text style={styles.radiusText}>{radiusKm} km Radius</Text>
        </Pressable>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={16} color={Colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search hostel or block..."
            placeholderTextColor={Colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={16} color={Colors.textMuted} />
            </Pressable>
          )}
        </View>

        <Pressable
          style={styles.filterBtn}
          onPress={() => router.push('/filters')}
        >
          <Text style={styles.filterBtnText}>
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={hostels}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <LinearGradient
              colors={['#CCFBF1', '#E0F2FE', '#D1FAE5']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.mapBox}
            >
              <View style={styles.mapGridLineHorizontal} />
              <View style={styles.mapGridLineVertical} />

              <View style={styles.ucpPin}>
                <Ionicons name="location" size={12} color="#EF4444" />
                <Text style={styles.ucpPinText}>UCP Gate 1</Text>
              </View>

              <View style={styles.googleBadge}>
                <Text style={styles.googleBadgeText}>Google Maps</Text>
              </View>

              {hostels.slice(0, 3).map((hostel) => {
                const isSelected = selectedPinId === hostel.id;
                return (
                  <Pressable
                    key={hostel.id}
                    onPress={() => {
                      setSelectedPinId(hostel.id);
                      router.push(`/hostel/${hostel.id}`);
                    }}
                    style={[
                      styles.pricePin,
                      {
                        top: `${hostel.mapCoords.topPct}%`,
                        left: `${hostel.mapCoords.leftPct}%`,
                      },
                      isSelected && styles.pricePinSelected,
                    ]}
                  >
                    <Text style={styles.pricePinText}>
                      PKR {(hostel.monthlyRent / 1000).toFixed(hostel.monthlyRent % 1000 === 0 ? 0 : 1)}k •{' '}
                      {hostel.distanceKm} km
                    </Text>
                  </Pressable>
                );
              })}
            </LinearGradient>

            <View style={styles.resultsBar}>
              <Text style={styles.resultsCount}>
                {hostels.length} Verified Hostel{hostels.length === 1 ? '' : 's'} Found
              </Text>
              <Pressable onPress={cycleSort}>
                <Text style={styles.sortText}>Sort: {sortMode} ▾</Text>
              </Pressable>
            </View>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="search-outline" size={32} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No matching hostels found</Text>
            <Text style={styles.emptySubtitle}>
              Try widening your radius or resetting filters.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <HostelCard
            hostel={item}
            highlighted={selectedPinId === item.id}
            onPress={() => router.push(`/hostel/${item.id}`)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: Colors.surface,
  },
  nearCampus: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 0.6,
  },
  campusTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  radiusPill: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radius.pill,
  },
  radiusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 18,
    paddingBottom: 12,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    height: 42,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: Colors.textPrimary,
  },
  filterBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingHorizontal: 16,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 24,
  },
  mapBox: {
    height: 155,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#BAE6FD',
    marginBottom: 14,
  },
  mapGridLineHorizontal: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.65)',
  },
  mapGridLineVertical: {
    position: 'absolute',
    left: '48%',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: 'rgba(255,255,255,0.65)',
  },
  ucpPin: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primaryDark,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
  ucpPinText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  googleBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: Colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.sm,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  googleBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  pricePin: {
    position: 'absolute',
    backgroundColor: '#0F172A',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.pill,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 3,
  },
  pricePinSelected: {
    backgroundColor: Colors.primary,
  },
  pricePinText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  resultsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultsCount: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  sortText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 36,
    gap: 6,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
