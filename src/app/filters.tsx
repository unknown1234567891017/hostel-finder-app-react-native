import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, Radius } from '../constants/theme';
import { ALL_FACILITIES } from '../data/hostels';
import { useHostly } from '../context/HostlyContext';
import { FilterState, GenderType, RoomOccupancy } from '../types/hostly';

const DISTANCES = [1, 3, 5];
const GENDERS: GenderType[] = ['Boys', 'Girls'];
const OCCUPANCIES: RoomOccupancy[] = ['1-Seater', '2-Seater', '3-Seater'];

export default function MultiSelectFiltersScreen() {
  const { filters, setFilters, getFilteredHostels } = useHostly();
  const [draft, setDraft] = useState<FilterState>(filters);

  const matchingCount = useMemo(
    () => getFilteredHostels(draft).length,
    [getFilteredHostels, draft]
  );

  const toggleOccupancy = (occ: RoomOccupancy) => {
    setDraft((prev) => ({
      ...prev,
      occupancies: prev.occupancies.includes(occ)
        ? prev.occupancies.filter((item) => item !== occ)
        : [...prev.occupancies, occ],
    }));
  };

  const toggleFacility = (fac: string) => {
    setDraft((prev) => ({
      ...prev,
      facilities: prev.facilities.includes(fac)
        ? prev.facilities.filter((item) => item !== fac)
        : [...prev.facilities, fac],
    }));
  };

  const handleReset = () => {
    setDraft({
      maxDistanceKm: null,
      minRent: '',
      maxRent: '',
      gender: null,
      occupancies: [],
      facilities: [],
    });
  };

  const handleApply = () => {
    setFilters(draft);
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>Filter Hostels</Text>
        <Pressable onPress={handleReset} hitSlop={8}>
          <Text style={styles.resetText}>Reset All</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.sectionLabel}>Max Distance from UCP</Text>
        <View style={styles.rowPills}>
          {DISTANCES.map((km) => {
            const active = draft.maxDistanceKm === km;
            return (
              <Pressable
                key={km}
                style={[styles.pillFlex, active && styles.pillActive]}
                onPress={() =>
                  setDraft((prev) => ({
                    ...prev,
                    maxDistanceKm: active ? null : km,
                  }))
                }
              >
                <Text style={[styles.pillText, active && styles.pillTextActive]}>
                  &lt; {km} km
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionLabel}>Monthly Rent Range (PKR)</Text>
        <View style={styles.rentRow}>
          <View style={styles.rentInputBox}>
            <Text style={styles.rentPrefix}>Min:</Text>
            <TextInput
              style={styles.rentInput}
              keyboardType="numeric"
              placeholder="10,000"
              placeholderTextColor={Colors.textMuted}
              value={draft.minRent}
              onChangeText={(v) => setDraft((prev) => ({ ...prev, minRent: v }))}
            />
          </View>
          <View style={styles.rentInputBox}>
            <Text style={styles.rentPrefix}>Max:</Text>
            <TextInput
              style={styles.rentInput}
              keyboardType="numeric"
              placeholder="22,000"
              placeholderTextColor={Colors.textMuted}
              value={draft.maxRent}
              onChangeText={(v) => setDraft((prev) => ({ ...prev, maxRent: v }))}
            />
          </View>
        </View>

        <Text style={styles.sectionLabel}>Gender</Text>
        <View style={styles.rowPills}>
          {GENDERS.map((g) => {
            const active = draft.gender === g;
            return (
              <Pressable
                key={g}
                style={[styles.pillFlex, active && styles.pillActive]}
                onPress={() =>
                  setDraft((prev) => ({
                    ...prev,
                    gender: active ? null : g,
                  }))
                }
              >
                <Text style={[styles.pillText, active && styles.pillTextActive]}>
                  {g} Hostel
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionLabel}>Room Occupancy</Text>
        <View style={styles.rowPills}>
          {OCCUPANCIES.map((occ) => {
            const active = draft.occupancies.includes(occ);
            return (
              <Pressable
                key={occ}
                style={[styles.pillFlex, active && styles.pillActive]}
                onPress={() => toggleOccupancy(occ)}
              >
                <Text style={[styles.pillText, active && styles.pillTextActive]}>
                  {occ}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionLabel}>Facilities</Text>
        <View style={styles.wrapPills}>
          {ALL_FACILITIES.map((fac) => {
            const active = draft.facilities.includes(fac);
            return (
              <Pressable
                key={fac}
                style={[styles.facilityPill, active && styles.pillActive]}
                onPress={() => toggleFacility(fac)}
              >
                <Text style={[styles.pillText, active && styles.pillTextActive]}>
                  {active ? `✓ ${fac}` : fac}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.applyBtn} onPress={handleApply}>
          <Text style={styles.applyText}>
            Show {matchingCount} Matching Hostel{matchingCount === 1 ? '' : 's'}
          </Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  resetText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 24,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
    marginTop: 10,
  },
  rowPills: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  pillFlex: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    borderRadius: Radius.pill,
    paddingVertical: 10,
    alignItems: 'center',
  },
  pillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  pillTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  rentRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 8,
  },
  rentInputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    height: 44,
    gap: 6,
  },
  rentPrefix: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  rentInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
  },
  wrapPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 2,
  },
  facilityPill: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    borderRadius: Radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  applyBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
