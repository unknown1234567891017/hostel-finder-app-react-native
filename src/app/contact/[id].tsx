import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Linking,
  Modal,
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
import { router, useLocalSearchParams } from 'expo-router';
import { Colors, Radius } from '../../constants/theme';
import { useHostly } from '../../context/HostlyContext';

const ROOM_OPTIONS = [
  '1-Seater Private Room',
  '2-Seater Shared Room',
  '3-Seater Shared Room',
];

const MOVE_IN_OPTIONS = [
  'Fall Semester (Next Week)',
  'Next Month',
  'Immediate Move-In',
];

export default function ContactOwnerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { hostels, user, sendInquiry } = useHostly();
  const hostel = hostels.find((h) => h.id === id) || hostels[0];

  const [roomType, setRoomType] = useState('2-Seater Shared Room');
  const [moveInMonth, setMoveInMonth] = useState('Fall Semester (Next Week)');
  const [message, setMessage] = useState(
    'Assalam-o-Alaikum, I am a UCP student looking for 1 bed in a 2-seater room. Is it available for visit today?'
  );
  const [pickerType, setPickerType] = useState<'room' | 'moveIn' | null>(null);

  const handleDirectCall = () => {
    const cleanPhone = hostel.ownerPhone.replace(/[^0-9+]/g, '');
    Linking.openURL(`tel:${cleanPhone}`);
  };

  const handleWhatsApp = () => {
    const cleanPhone = hostel.ownerPhone.replace(/[^0-9]/g, '');
    const intlPhone = cleanPhone.startsWith('0')
      ? `92${cleanPhone.slice(1)}`
      : cleanPhone;
    const prefilled = encodeURIComponent(
      `Hi, I found ${hostel.name} on Hostly. ${message}`
    );
    Linking.openURL(`https://wa.me/${intlPhone}?text=${prefilled}`);
  };

  const handleSendInquiry = () => {
    if (!message.trim()) {
      Alert.alert('Message Required', 'Please write a short message to the owner.');
      return;
    }
    sendInquiry({
      hostelId: hostel.id,
      hostelName: hostel.name,
      studentName: `${user?.name || 'Sheraz Akram'} (UCP)`,
      roomType,
      moveInMonth,
      message: message.trim(),
    });
    Alert.alert(
      'Inquiry Sent!',
      `Your inquiry has been sent directly to ${hostel.ownerName}.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  const options = pickerType === 'room' ? ROOM_OPTIONS : MOVE_IN_OPTIONS;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Pressable style={styles.backRow} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={18} color={Colors.textPrimary} />
            <Text style={styles.backText}>Back</Text>
          </Pressable>

          <Text style={styles.title}>Contact Hostel Owner</Text>
          <Text style={styles.subtitle}>
            Direct communication • Zero agent fees
          </Text>

          <View style={styles.ownerCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.ownerName}>{hostel.ownerName}</Text>
              <Text style={styles.ownerMeta}>Owner • {hostel.name}</Text>
            </View>
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>Verified ID</Text>
            </View>
          </View>

          <View style={styles.actionRow}>
            <Pressable style={styles.callBtn} onPress={handleDirectCall}>
              <Ionicons name="call" size={16} color="#FFFFFF" />
              <Text style={styles.actionBtnText}>Direct Call</Text>
            </Pressable>

            <Pressable style={styles.whatsappBtn} onPress={handleWhatsApp}>
              <Ionicons name="logo-whatsapp" size={16} color="#FFFFFF" />
              <Text style={styles.actionBtnText}>WhatsApp</Text>
            </Pressable>
          </View>

          <View style={styles.infoBanner}>
            <Text style={styles.infoBannerText}>
              WhatsApp opens with pre-filled message: &quot;Hi, I found{' '}
              {hostel.name.split(' ')[0]} Hostel on Hostly...&quot;
            </Text>
          </View>

          <Text style={styles.formHeading}>Or Send In-App Inquiry Form</Text>

          <Text style={styles.fieldLabel}>Preferred Room Type</Text>
          <Pressable
            style={styles.dropdown}
            onPress={() => setPickerType('room')}
          >
            <Text style={styles.dropdownText}>{roomType}</Text>
            <Ionicons name="chevron-down" size={18} color={Colors.textSecondary} />
          </Pressable>

          <Text style={styles.fieldLabel}>Expected Move-In Month</Text>
          <Pressable
            style={styles.dropdown}
            onPress={() => setPickerType('moveIn')}
          >
            <Text style={styles.dropdownText}>{moveInMonth}</Text>
            <Ionicons name="chevron-down" size={18} color={Colors.textSecondary} />
          </Pressable>

          <Text style={styles.fieldLabel}>Message to Owner</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            value={message}
            onChangeText={setMessage}
            placeholder="Write your message..."
            placeholderTextColor={Colors.textMuted}
          />
        </ScrollView>

        <View style={styles.footer}>
          <Pressable style={styles.submitBtn} onPress={handleSendInquiry}>
            <Text style={styles.submitText}>Send Inquiry to Owner</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      <Modal
        visible={pickerType !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerType(null)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setPickerType(null)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {pickerType === 'room' ? 'Preferred Room Type' : 'Expected Move-In'}
            </Text>
            {options.map((opt) => (
              <Pressable
                key={opt}
                style={styles.modalOption}
                onPress={() => {
                  if (pickerType === 'room') setRoomType(opt);
                  else setMoveInMonth(opt);
                  setPickerType(null);
                }}
              >
                <Text style={styles.modalOptionText}>{opt}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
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
    paddingTop: 10,
    paddingBottom: 24,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  backText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 14,
  },
  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: 14,
    marginBottom: 12,
  },
  ownerName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  ownerMeta: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  verifiedBadge: {
    backgroundColor: Colors.successBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.successText,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  callBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  whatsappBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    backgroundColor: Colors.whatsapp,
    borderRadius: Radius.md,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  infoBanner: {
    backgroundColor: Colors.accentLight,
    borderRadius: Radius.md,
    padding: 12,
    marginBottom: 18,
  },
  infoBannerText: {
    fontSize: 12,
    lineHeight: 17,
    color: Colors.accentText,
    fontWeight: '600',
  },
  formHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    height: 46,
    marginBottom: 14,
  },
  dropdownText: {
    fontSize: 13,
    color: Colors.textPrimary,
  },
  textArea: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: 12,
    minHeight: 92,
    fontSize: 13,
    color: Colors.textPrimary,
    lineHeight: 19,
  },
  footer: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  submitBtn: {
    backgroundColor: Colors.accent,
    borderRadius: Radius.md,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: 18,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 10,
  },
  modalOption: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  modalOptionText: {
    fontSize: 14,
    color: Colors.textPrimary,
  },
});
