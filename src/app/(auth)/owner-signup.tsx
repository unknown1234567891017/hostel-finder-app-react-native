import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { FormInput } from '../../components/FormInput';
import { SegmentedControl } from '../../components/SegmentedControl';
import { Colors, Radius } from '../../constants/theme';
import { useHostly } from '../../context/HostlyContext';

export default function OwnerSignUpScreen() {
  const { signInAsOwner } = useHostly();
  const [name, setName] = useState('Haji Muhammad Tariq');
  const [phone, setPhone] = useState('0300-4123456');
  const [email, setEmail] = useState('tariq.hostels@gmail.com');
  const [password, setPassword] = useState('ownerpass123');

  const handleSegmentChange = (val: 'login' | 'signup') => {
    if (val === 'login') {
      router.replace('/(auth)/owner-login');
    }
  };

  const handleRegister = () => {
    signInAsOwner({ name, phone, email });
    router.replace('/(owner)/dashboard');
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
          <View style={styles.badge}>
            <Text style={styles.badgeText}>OWNER REGISTRATION</Text>
          </View>

          <Text style={styles.title}>Register as Owner</Text>
          <Text style={styles.subtitle}>
            Create your owner account to list hostels near UCP Lahore.
          </Text>

          <SegmentedControl
            options={[
              { label: 'Owner Login', value: 'login' },
              { label: 'Owner Sign Up', value: 'signup' },
            ]}
            value="signup"
            onChange={handleSegmentChange}
          />

          <FormInput
            label="Owner Full Name"
            value={name}
            onChangeText={setName}
            placeholder="Enter full name"
          />

          <FormInput
            label="Mobile Number (WhatsApp / Call)"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="0300-XXXXXXX"
          />

          <FormInput
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="owner@email.com"
          />

          <FormInput
            label="Create Password"
            value={password}
            onChangeText={setPassword}
            isPassword
            placeholder="Create password"
          />

          <Pressable style={styles.primaryBtn} onPress={handleRegister}>
            <Text style={styles.primaryBtnText}>Register & Continue</Text>
          </Pressable>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an owner account? </Text>
            <Pressable onPress={() => router.replace('/(auth)/owner-login')}>
              <Text style={styles.footerLink}>Log In</Text>
            </Pressable>
          </View>
        </ScrollView>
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
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 32,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    marginBottom: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.accentText,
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
});
