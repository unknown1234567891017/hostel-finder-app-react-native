import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Colors, Radius } from '../constants/theme';

const VALUE_PROPS = [
  '100% Admin-verified listings',
  'Distance from University Gate',
  'Authentic student ratings & reviews',
];

export default function SplashOnboardingScreen() {
  return (
    <LinearGradient
      colors={['#0D6B61', '#0A4B47', '#082E32']}
      style={styles.gradient}
    >
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topSection}>
          <View style={styles.logoBox}>
            <Text style={styles.logoLetter}>H</Text>
          </View>

          <Text style={styles.brandName}>Hostly</Text>
          <Text style={styles.tagline}>
            Verified student hostels near UCP Lahore. Zero agent commission. Direct
            owner contact.
          </Text>

          <View style={styles.whyCard}>
            <Text style={styles.whyHeading}>WHY HOSTLY?</Text>
            {VALUE_PROPS.map((item) => (
              <View key={item} style={styles.whyRow}>
                <Text style={styles.whyCheck}>✓</Text>
                <Text style={styles.whyText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.bottomActions}>
          <Pressable
            style={styles.primaryBtn}
            onPress={() => router.push('/(auth)/student-signup')}
          >
            <Text style={styles.primaryBtnText}>Find a Hostel Now</Text>
          </Pressable>

          <Pressable
            style={styles.secondaryBtn}
            onPress={() => router.push('/(auth)/owner-login')}
          >
            <Text style={styles.secondaryBtnText}>List Your Hostel (Owner)</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 22,
    paddingVertical: 20,
    justifyContent: 'space-between',
  },
  topSection: {
    marginTop: 32,
  },
  logoBox: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoLetter: {
    fontSize: 30,
    fontWeight: '900',
    color: '#0F172A',
  },
  brandName: {
    fontSize: 34,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  tagline: {
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.84)',
    marginBottom: 28,
  },
  whyCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    borderRadius: Radius.lg,
    padding: 18,
  },
  whyHeading: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: Colors.accent,
    marginBottom: 12,
  },
  whyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  whyCheck: {
    fontSize: 14,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.85)',
  },
  whyText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.92)',
    fontWeight: '500',
  },
  bottomActions: {
    gap: 12,
    marginBottom: 10,
  },
  primaryBtn: {
    backgroundColor: Colors.accent,
    borderRadius: Radius.md,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  secondaryBtn: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: Radius.md,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
