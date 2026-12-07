import React, { useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors, Radius } from '../../constants/theme';
import { useHostly } from '../../context/HostlyContext';

export default function HostelProfileDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { hostels, savedIds, toggleSaved } = useHostly();
  const [photoIndex, setPhotoIndex] = useState(1);

  const hostel = hostels.find((h) => h.id === id) || hostels[0];
  const isSaved = savedIds.includes(hostel.id);

  const handleOpenDirections = () => {
    const query = encodeURIComponent(`${hostel.name} ${hostel.address} Lahore`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <LinearGradient
          colors={['#0D6B61', '#093638']}
          style={styles.heroCard}
        >
          <View style={styles.heroTopRow}>
            <Pressable style={styles.heroPill} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={14} color="#FFFFFF" />
              <Text style={styles.heroPillText}>Back</Text>
            </Pressable>

            <Pressable
              style={styles.heroPill}
              onPress={() => toggleSaved(hostel.id)}
            >
              <Ionicons
                name={isSaved ? 'heart' : 'heart-outline'}
                size={14}
                color={isSaved ? '#F87171' : '#FFFFFF'}
              />
              <Text style={styles.heroPillText}>
                {isSaved ? 'Saved' : 'Save'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.heroBottomRow}>
            <View style={styles.verifiedPill}>
              <Text style={styles.verifiedPillText}>✓ Verified Listing</Text>
            </View>

            <Pressable
              style={styles.heroPill}
              onPress={() =>
                setPhotoIndex((prev) =>
                  prev >= hostel.photoCount ? 1 : prev + 1
                )
              }
            >
              <Text style={styles.heroPillText}>
                {photoIndex} / {hostel.photoCount} Photos
              </Text>
            </Pressable>
          </View>
        </LinearGradient>

        <View style={styles.titleRow}>
          <Text style={styles.title}>{hostel.name}</Text>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={15} color={Colors.accent} />
            <Text style={styles.ratingText}>{hostel.rating.toFixed(1)}</Text>
          </View>
        </View>

        <Text style={styles.address}>
          {hostel.address} • {hostel.distanceKm} km ({hostel.walkMinutes} min walk) from UCP
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>{hostel.roomType}</Text>
            <Text style={[styles.statValue, { color: Colors.primary }]}>
              PKR {(hostel.monthlyRent / 1000).toFixed(1)}k
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Seats Left</Text>
            <Text style={styles.statValue}>{hostel.seatsLeft} Beds</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Curfew</Text>
            <Text style={styles.statValue}>{hostel.curfew}</Text>
          </View>
        </View>

        <Text style={styles.sectionHeading}>Included Facilities</Text>
        <View style={styles.facilitiesWrap}>
          {hostel.facilities.map((fac) => (
            <View key={fac} style={styles.facilityChip}>
              <Text style={styles.facilityChipText}>{fac}</Text>
            </View>
          ))}
        </View>

        <Pressable style={styles.mapRow} onPress={handleOpenDirections}>
          <View style={styles.mapRowLeft}>
            <Ionicons name="location" size={16} color={Colors.dangerText} />
            <Text style={styles.mapRowTitle}>Exact Google Maps Pin</Text>
          </View>
          <Text style={styles.directionsLink}>Open Directions ↗</Text>
        </Pressable>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={styles.reviewsBtn}
          onPress={() => router.push(`/reviews/${hostel.id}`)}
        >
          <Text style={styles.reviewsBtnText}>
            ★ Reviews ({hostel.reviewCount})
          </Text>
        </Pressable>

        <Pressable
          style={styles.contactBtn}
          onPress={() => router.push(`/contact/${hostel.id}`)}
        >
          <Text style={styles.contactBtnText}>Contact Owner</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  scroll: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 24,
  },
  heroCard: {
    height: 170,
    borderRadius: Radius.lg,
    padding: 14,
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(15,23,42,0.55)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.pill,
  },
  heroPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  verifiedPill: {
    backgroundColor: Colors.successBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
  verifiedPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.successText,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    color: Colors.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.accentText,
  },
  address: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  facilitiesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  facilityChip: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  facilityChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  mapRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  mapRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  mapRowTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  directionsLink: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  reviewsBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewsBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  contactBtn: {
    flex: 1.2,
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
