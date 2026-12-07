import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { FormInput } from '../../components/FormInput';
import { SegmentedControl } from '../../components/SegmentedControl';
import { Colors, Radius } from '../../constants/theme';
import { CAMPUSES } from '../../data/hostels';
import { useHostly } from '../../context/HostlyContext';

export default function StudentSignUpScreen() {
  const { signInAsStudent } = useHostly();
  const [name, setName] = useState('Sheraz Akram');
  const [contact, setContact] = useState('0331-3331440 / sheraz@ucp.edu.pk');
  const [campus, setCampus] = useState(CAMPUSES[0]);
  const [password, setPassword] = useState('password123456');
  const [campusModalVisible, setCampusModalVisible] = useState(false);

  const handleRoleSwitch = (role: 'student' | 'owner') => {
    if (role === 'owner') {
      router.replace('/(auth)/owner-signup');
    }
  };

  const handleCreateAccount = () => {
    const parts = contact.split('/').map((s) => s.trim());
    const phone = parts.find((p) => /\d{4}/.test(p)) || '0331-3331440';
    const email = parts.find((p) => p.includes('@')) || 'sheraz@ucp.edu.pk';
    signInAsStudent({
      name,
      phone,
      email,
      campus: campus.includes('UCP') ? 'UCP Lahore' : campus,
    });
    router.replace('/(student)/explore');
  };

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
          <Text style={styles.title}>Welcome to Hostly</Text>
          <Text style={styles.subtitle}>
            Sign in or create an account to save hostels & post reviews.
          </Text>

          <SegmentedControl
            options={[
              { label: 'Student', value: 'student' },
              { label: 'Hostel Owner', value: 'owner' },
            ]}
            value="student"
            onChange={handleRoleSwitch}
          />

          <FormInput
            label="Full Name"
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
          />

          <FormInput
            label="Phone Number or University Email"
            value={contact}
            onChangeText={setContact}
            placeholder="03XX-XXXXXXX / email@ucp.edu.pk"
            autoCapitalize="none"
          />

          <View style={styles.fieldWrapper}>
            <Text style={styles.fieldLabel}>University Campus</Text>
            <Pressable
              style={styles.dropdown}
              onPress={() => setCampusModalVisible(true)}
            >
              <Text style={styles.dropdownText} numberOfLines={1}>
                {campus}
              </Text>
              <Ionicons name="chevron-down" size={18} color={Colors.textSecondary} />
            </Pressable>
          </View>

          <FormInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            isPassword
            placeholder="Enter password"
          />

          <Pressable style={styles.primaryBtn} onPress={handleCreateAccount}>
            <Text style={styles.primaryBtnText}>Create Account & Continue</Text>
          </Pressable>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already registered? </Text>
            <Pressable onPress={() => router.push('/(auth)/student-signin')}>
              <Text style={styles.footerLink}>Sign In</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={campusModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCampusModalVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setCampusModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Select University Campus</Text>
            {CAMPUSES.map((item) => (
              <Pressable
                key={item}
                style={styles.modalOption}
                onPress={() => {
                  setCampus(item);
                  setCampusModalVisible(false);
                }}
              >
                <Text
                  style={[
                    styles.modalOptionText,
                    item === campus && styles.modalOptionActive,
                  ]}
                >
                  {item}
                </Text>
                {item === campus && (
                  <Ionicons name="checkmark" size={18} color={Colors.primary} />
                )}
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
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 18,
  },
  fieldWrapper: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    height: 48,
  },
  dropdownText: {
    fontSize: 14,
    color: Colors.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  primaryBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
  },
  footerText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  footerLink: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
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
    marginBottom: 12,
  },
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  modalOptionText: {
    fontSize: 14,
    color: Colors.textPrimary,
  },
  modalOptionActive: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
