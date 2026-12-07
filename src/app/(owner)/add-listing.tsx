import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Radius } from '../../constants/theme';
import { useHostly } from '../../context/HostlyContext';
import { GenderType } from '../../types/hostly';

const FACILITY_OPTIONS = ['WiFi', 'Mess', 'UPS', 'AC'];
const PIN_DISTANCES = [0.8, 0.5, 1.2, 1.5];

export default function AddHostelListingScreen() {
  const { addListing } = useHostly();
  const [name, setName] = useState('UCP Executive Boys Hostel');
  const [gender, setGender] = useState<GenderType>('Boys');
  const [monthlyRent, setMonthlyRent] = useState('17,500');
  const [pinIndex, setPinIndex] = useState(0);
  const [facilities, setFacilities] = useState<string[]>(['WiFi', 'Mess', 'UPS']);
  const [photos, setPhotos] = useState<string[]>(['Room 1', 'Building']);

  const toggleFacility = (fac: string) => {
    setFacilities((prev) =>
      prev.includes(fac) ? prev.filter((item) => item !== fac) : [...prev, fac]
    );
  };

  const handleAddPhoto = () => {
    setPhotos((prev) => [...prev, `Room ${prev.length + 1}`]);
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Hostel Name Required', 'Please enter your hostel name.');
      return;
    }
    const parsedRent = Number(monthlyRent.replace(/[^0-9]/g, '')) || 17500;
    if (photos.length < 3) {
      Alert.alert(
        'Minimum 3 Photos Required',
        'Tap "+ Add" to upload at least 3 photos of your hostel.'
      );
      return;
    }

    addListing({
      name: name.trim(),
      gender,
      monthlyRent: parsedRent,
      distanceKm: PIN_DISTANCES[pinIndex],
      facilities,
      photoCount: photos.length,
    });

    Alert.alert(
      'Submitted for Verification',
      'Your hostel listing has been submitted for admin approval.',
      [{ text: 'View Dashboard', onPress: () => router.replace('/(owner)/dashboard') }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Add Hostel Details</Text>

          <Text style={styles.fieldLabel}>Hostel Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter hostel name"
            placeholderTextColor={Colors.textMuted}
          />

          <View style={styles.twoCol}>
            <View style={{ flex: 1 }}>
              <Text style={styles.fieldLabel}>Gender</Text>
              <Pressable
                style={styles.selectBox}
                onPress={() => setGender((g) => (g === 'Boys' ? 'Girls' : 'Boys'))}
              >
                <Text style={styles.selectText}>{gender}</Text>
                <Ionicons
                  name="chevron-down"
                  size={16}
                  color={Colors.textSecondary}
                />
              </Pressable>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.fieldLabel}>Monthly Rent (PKR)</Text>
              <TextInput
                style={styles.input}
                value={monthlyRent}
                onChangeText={setMonthlyRent}
                keyboardType="numeric"
                placeholder="17,500"
                placeholderTextColor={Colors.textMuted}
              />
            </View>
          </View>

          <Text style={styles.fieldLabel}>Google Maps Location Pin</Text>
          <Pressable
            style={styles.pinBox}
            onPress={() =>
              setPinIndex((prev) => (prev + 1) % PIN_DISTANCES.length)
            }
          >
            <Ionicons name="location" size={16} color={Colors.dangerText} />
            <Text style={styles.pinText}>
              Pin Dropped ({PIN_DISTANCES[pinIndex]} km from UCP)
            </Text>
          </Pressable>

          <Text style={styles.fieldLabel}>Facilities Available</Text>
          <View style={styles.facRow}>
            {FACILITY_OPTIONS.map((fac) => {
              const active = facilities.includes(fac);
              return (
                <Pressable
                  key={fac}
                  style={[styles.facPill, active && styles.facPillActive]}
                  onPress={() => toggleFacility(fac)}
                >
                  <Text
                    style={[
                      styles.facPillText,
                      active && styles.facPillTextActive,
                    ]}
                  >
                    {fac}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.fieldLabel}>
            Upload Photos (Min 3 Required) — {photos.length} added
          </Text>
          <View style={styles.photosRow}>
            {photos.slice(0, 2).map((p) => (
              <View key={p} style={styles.photoSlot}>
                <Text style={styles.photoSlotText}>{p}</Text>
              </View>
            ))}

            <Pressable style={styles.addPhotoSlot} onPress={handleAddPhoto}>
              <Text style={styles.addPhotoText}>
                {photos.length >= 3 ? `✓ ${photos.length} Photos` : '+ Add'}
              </Text>
            </Pressable>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Pressable style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitText}>Submit for Admin Verification</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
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
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 6,
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    height: 46,
    fontSize: 14,
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 10,
  },
  selectBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    height: 46,
    marginBottom: 10,
  },
  selectText: {
    fontSize: 14,
    color: Colors.textPrimary,
  },
  pinBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: Radius.md,
    height: 44,
    marginBottom: 12,
  },
  pinText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
  facRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  facPill: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  facPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  facPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  facPillTextActive: {
    color: '#FFFFFF',
  },
  photosRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  photoSlot: {
    flex: 1,
    height: 70,
    borderRadius: Radius.md,
    backgroundColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoSlotText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  addPhotoSlot: {
    flex: 1,
    height: 70,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPhotoText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  footer: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
