import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, Radius } from '../../constants/theme';
import { useHostly } from '../../context/HostlyContext';

export default function OwnerProfileScreen() {
  const { user, ownerHostels, inquiries, signOut } = useHostly();

  const handleLogout = () => {
    signOut();
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.profileCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{user?.name || 'Haji Muhammad Tariq'}</Text>
            <Text style={styles.meta}>
              {user?.phone || '0300-4123456'} • {user?.email || 'tariq.hostels@gmail.com'}
            </Text>
          </View>
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>Verified Owner</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={[styles.statNum, { color: Colors.primary }]}>
              {ownerHostels.length}
            </Text>
            <Text style={styles.statLabel}>Listed Hostels</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNum, { color: Colors.accentText }]}>★ 4.8</Text>
            <Text style={styles.statLabel}>Owner Rating</Text>
          </View>
        </View>

        <View style={styles.menuCard}>
          <View style={styles.menuRow}>
            <Text style={styles.menuLabel}>CNIC & Ownership Proof</Text>
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          </View>
          <Pressable
            style={styles.menuRow}
            onPress={() => router.push('/(owner)/dashboard')}
          >
            <Text style={styles.menuLabel}>Manage My Hostels</Text>
            <Text style={styles.menuVal}>{ownerHostels.length} →</Text>
          </Pressable>
          <Pressable
            style={[styles.menuRow, { borderBottomWidth: 0 }]}
            onPress={() => router.push('/(owner)/inquiries')}
          >
            <Text style={styles.menuLabel}>Student Inquiries</Text>
            <Text style={styles.menuVal}>{inquiries.length} →</Text>
          </Pressable>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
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
  scroll: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 24,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: 16,
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  meta: {
    fontSize: 12,
    color: Colors.textSecondary,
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
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: 14,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  menuCard: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    paddingHorizontal: 16,
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  menuVal: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  footer: {
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  logoutBtn: {
    backgroundColor: Colors.dangerBg,
    borderRadius: Radius.md,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.dangerText,
  },
});
