import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Radius } from '../../constants/theme';
import { useHostly } from '../../context/HostlyContext';

export default function CompareHostelsScreen() {
  const { approvedHostels, compareIds } = useHostly();

  const selected = approvedHostels.filter((h) => compareIds.includes(h.id));
  const bestMatch =
    selected.length > 0
      ? [...selected].sort((a, b) => b.rating - a.rating)[0]
      : approvedHostels[0];

  const shortName = (name: string) => name.split(' ').slice(0, 2).join(' ');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Side-by-Side Compare</Text>

        {selected.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons
              name="git-compare-outline"
              size={34}
              color={Colors.textMuted}
            />
            <Text style={styles.emptyTitle}>No hostels selected</Text>
            <Text style={styles.emptySub}>
              Go to Saved Hostels and select up to 3 hostels to compare.
            </Text>
          </View>
        ) : (
          <View style={styles.tableCard}>
            <View style={styles.headerRow}>
              {selected.map((h) => (
                <View key={h.id} style={styles.col}>
                  <Text style={styles.colHeader} numberOfLines={1}>
                    {shortName(h.name)}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.metricBlock}>
              <Text style={styles.metricLabel}>Monthly Rent</Text>
              <View style={styles.valuesRow}>
                {selected.map((h) => (
                  <View key={h.id} style={styles.col}>
                    <Text style={styles.metricValue}>
                      PKR {(h.monthlyRent / 1000).toFixed(1)}k
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.metricBlock}>
              <Text style={styles.metricLabel}>Distance from UCP</Text>
              <View style={styles.valuesRow}>
                {selected.map((h) => (
                  <View key={h.id} style={styles.col}>
                    <Text style={styles.metricValue}>{h.distanceKm} km</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.metricBlock}>
              <Text style={styles.metricLabel}>Mess Included</Text>
              <View style={styles.valuesRow}>
                {selected.map((h) => (
                  <View key={h.id} style={styles.col}>
                    <Text
                      style={[
                        styles.metricValue,
                        {
                          color:
                            h.messIncluded === 'No'
                              ? Colors.dangerText
                              : Colors.successText,
                        },
                      ]}
                    >
                      {h.messIncluded}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={[styles.metricBlock, { borderBottomWidth: 0 }]}>
              <Text style={styles.metricLabel}>Student Rating</Text>
              <View style={styles.valuesRow}>
                {selected.map((h) => (
                  <View key={h.id} style={styles.col}>
                    <Text style={styles.metricValue}>★ {h.rating.toFixed(1)}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {bestMatch && (
        <View style={styles.footer}>
          <Pressable
            style={styles.ctaBtn}
            onPress={() => router.push(`/contact/${bestMatch.id}`)}
          >
            <Text style={styles.ctaText}>
              Contact Best Match ({bestMatch.name.split(' ')[0]})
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
  scroll: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 24,
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  tableCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  col: {
    flex: 1,
    paddingRight: 6,
  },
  colHeader: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.primary,
  },
  metricBlock: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  metricLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  valuesRow: {
    flexDirection: 'row',
  },
  metricValue: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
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
  ctaBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
