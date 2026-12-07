import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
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
import { useHostly } from '../../context/HostlyContext';

export default function OwnerLoginScreen() {
  const { signInAsOwner } = useHostly();
  const [identifier, setIdentifier] = useState('0300-4123456');
  const [password, setPassword] = useState('ownerpass123');
  const [rememberDevice, setRememberDevice] = useState(true);

  const handleSegmentChange = (val: 'login' | 'signup') => {
    if (val === 'signup') {
      router.replace('/(auth)/owner-signup');
    }
  };

  const handleLogin = () => {
    signInAsOwner({ phone: identifier });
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
            <Text style={styles.badgeText}>HOSTEL OWNER</Text>
          </View>

          <Text style={styles.title}>Owner Sign In</Text>
          <Text style={styles.subtitle}>
            Log in to manage your hostels, rent, and student inquiries.
          </Text>

          <SegmentedControl
            options={[
              { label: 'Owner Login', value: 'login' },
              { label: 'Owner Sign Up', value: 'signup' },
            ]}
            value="login"
            onChange={handleSegmentChange}
          />

          <FormInput
            label="Registered Phone or Email"
            value={identifier}
            onChangeText={setIdentifier}
            autoCapitalize="none"
            placeholder="0300-4123456"
          />

          <FormInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            isPassword
            placeholder="Enter password"
          />

          <View style={styles.optionsRow}>
            <Pressable
              style={styles.checkboxRow}
              onPress={() => setRememberDevice((prev) => !prev)}
            >
              <Ionicons
                name={rememberDevice ? 'checkbox' : 'square-outline'}
                size={18}
                color={rememberDevice ? Colors.primary : Colors.textSecondary}
              />
              <Text style={styles.rememberText}>Remember device</Text>
            </Pressable>

            <Pressable
              onPress={() =>
                Alert.alert(
                  'Forgot Password',
                  'Verification OTP will be sent to your registered mobile number.'
                )
              }
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </Pressable>
          </View>

          <Pressable style={styles.primaryBtn} onPress={handleLogin}>
            <Text style={styles.primaryBtnText}>Log In to Owner Portal</Text>
          </Pressable>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>New hostel owner? </Text>
            <Pressable onPress={() => router.replace('/(auth)/owner-signup')}>
              <Text style={styles.footerLink}>Create Owner Account</Text>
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
    backgroundColor: Colors.successBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    marginBottom: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.successText,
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
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 2,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rememberText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
  primaryBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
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
