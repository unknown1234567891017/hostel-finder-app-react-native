import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius } from '../constants/theme';
import { Hostel } from '../types/hostly';

interface HostelCardProps {
  hostel: Hostel;
  onPress: () => void;
  highlighted?: boolean;
}

export function HostelCard({ hostel, onPress, highlighted }: HostelCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, highlighted && styles.cardHighlighted]}
    >
      <View style={styles.topRow}>
        <View style={styles.verifiedBadge}>
          <Ionicons name="checkmark" size={12} color={Colors.successText} />
          <Text style={styles.verifiedText}>Admin Verified</Text>
        </View>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color={Colors.accent} />
          <Text style={styles.ratingText}>
            {hostel.rating.toFixed(1)} ({hostel.reviewCount})
          </Text>
        </View>
      </View>

      <Text style={styles.title}>{hostel.name}</Text>
      <Text style={styles.subtitle}>
        {hostel.distanceKm} km from UCP • {hostel.block}
      </Text>

      <View style={styles.bottomRow}>
        <View style={styles.priceWrap}>
          <Text style={styles.price}>PKR {hostel.monthlyRent.toLocaleString()}</Text>
          <Text style={styles.perMonth}> /month</Text>
        </View>
        <View style={styles.detailsBtn}>
          <Text style={styles.detailsText}>View Details</Text>
          <Ionicons name="arrow-forward" size={14} color={Colors.primary} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 12,
  },
  cardHighlighted: {
    borderColor: Colors.primary,
    borderWidth: 1.5,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.successBg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.successText,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.accentText,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.primary,
  },
  perMonth: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailsText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
});
