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

export default function StudentSignInScreen() {
  const { signInAsStudent } = useHostly();
  const [identifier, setIdentifier] = useState('sheraz@ucp.edu.pk / 0331-3331440');
  const [password, setPassword] = useState('password123456');
  const [keepSignedIn, setKeepSignedIn] = useState(true);

  const handleSegmentChange = (val: 'signup' | 'signin') => {
    if (val === 'signup') {
      router.replace('/(auth)/student-signup');
    }
  };

  const handleSignIn = () => {
    signInAsStudent({
      email: identifier.includes('@') ? identifier.split('/')[0].trim() : 'sheraz@ucp.edu.pk',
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
          <View style={styles.portalBadge}>
            <Text style={styles.portalBadgeText}>STUDENT PORTAL</Text>
          </View>

          <Text style={styles.title}>Student Sign In</Text>
          <Text style={styles.subtitle}>
            Sign in to access saved hostels, comparisons, and reviews.
          </Text>

          <SegmentedControl
            options={[
              { label: 'Sign Up', value: 'signup' },
              { label: 'Sign In', value: 'signin' },
            ]}
            value="signin"
            onChange={handleSegmentChange}
          />

          <FormInput
            label="University Email or Phone Number"
            value={identifier}
            onChangeText={setIdentifier}
            autoCapitalize="none"
            placeholder="sheraz@ucp.edu.pk"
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
              onPress={() => setKeepSignedIn((prev) => !prev)}
            >
              <Ionicons
                name={keepSignedIn ? 'checkbox' : 'square-outline'}
                size={18}
                color={keepSignedIn ? Colors.primary : Colors.textSecondary}
              />
              <Text style={styles.keepText}>Keep me signed in</Text>
            </Pressable>

            <Pressable
              onPress={() =>
                Alert.alert(
                  'Reset Password',
                  'A password reset OTP will be sent to your university email or phone.'
                )
              }
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </Pressable>
          </View>

          <Pressable style={styles.primaryBtn} onPress={handleSignIn}>
            <Text style={styles.primaryBtnText}>Sign In & Explore Hostels</Text>
          </Pressable>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>New student on Hostly? </Text>
            <Pressable onPress={() => router.replace('/(auth)/student-signup')}>
              <Text style={styles.footerLink}>Create Account</Text>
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
  portalBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.successBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    marginBottom: 10,
  },
  portalBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.successText,
    letterSpacing: 0.4,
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
  keepText: {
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
