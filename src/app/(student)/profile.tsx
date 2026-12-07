import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Radius } from '../../constants/theme';
import { CAMPUSES } from '../../data/hostels';
import { useHostly } from '../../context/HostlyContext';

export default function StudentProfileScreen() {
  const { user, savedIds, inquiries, hostels, signOut, updateCampus } = useHostly();
  const [campusModal, setCampusModal] = useState(false);

  const myReviewsCount = hostels.reduce(
    (acc, h) =>
      acc + h.reviews.filter((r) => r.author === (user?.name || 'Sheraz Akram')).length,
    0
  );
  const displayReviewsCount = Math.max(1, myReviewsCount);

  const handleLogOut = () => {
    signOut();
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.profileCard}>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{user?.name || 'Sheraz Akram'}</Text>
            <Text style={styles.meta}>
              {user?.campus || 'UCP Lahore'} • {user?.phone || '0331-3331440'}
            </Text>
          </View>
          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>Student</Text>
          </View>
        </View>

        <View style={styles.menuCard}>
          <Pressable
            style={styles.menuRow}
            onPress={() => router.push('/(student)/saved')}
          >
            <View style={styles.menuLeft}>
              <Ionicons name="heart" size={16} color={Colors.textPrimary} />
              <Text style={styles.menuLabel}>Saved Hostels</Text>
            </View>
            <Text style={styles.menuValue}>{savedIds.length} →</Text>
          </Pressable>

          <Pressable
            style={styles.menuRow}
            onPress={() =>
              Alert.alert(
                'Sent Inquiries',
                inquiries.length > 0
                  ? inquiries
                      .slice(0, 3)
                      .map((i) => `• ${i.hostelName} (${i.createdAt})`)
                      .join('\n')
                  : 'No inquiries sent yet.'
              )
            }
          >
            <View style={styles.menuLeft}>
              <Ionicons name="mail-outline" size={16} color={Colors.dangerText} />
              <Text style={styles.menuLabel}>Sent Inquiries</Text>
            </View>
            <Text style={styles.menuValue}>{inquiries.length} →</Text>
          </Pressable>

          <Pressable
            style={styles.menuRow}
            onPress={() => router.push('/reviews/al-falah')}
          >
            <View style={styles.menuLeft}>
              <Ionicons name="star" size={16} color={Colors.textPrimary} />
              <Text style={styles.menuLabel}>My Reviews</Text>
            </View>
            <Text style={styles.menuValue}>{displayReviewsCount} →</Text>
          </Pressable>

          <Pressable
            style={[styles.menuRow, { borderBottomWidth: 0 }]}
            onPress={() => setCampusModal(true)}
          >
            <View style={styles.menuLeft}>
              <Ionicons name="school" size={16} color={Colors.accentText} />
              <Text style={styles.menuLabel}>Campus Preference</Text>
            </View>
            <Text style={styles.campusValue}>{user?.campus || 'UCP Lahore'}</Text>
          </Pressable>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.logoutBtn} onPress={handleLogOut}>
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </View>

      <Modal
        visible={campusModal}
        transparent
        animationType="fade"
        onRequestClose={() => setCampusModal(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setCampusModal(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Campus Preference</Text>
            {CAMPUSES.map((c) => (
              <Pressable
                key={c}
                style={styles.modalOption}
                onPress={() => {
                  updateCampus(c.includes('UCP') ? 'UCP Lahore' : c);
                  setCampusModal(false);
                }}
              >
                <Text style={styles.modalOptionText}>{c}</Text>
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
    paddingTop: 18,
    paddingBottom: 24,
  },
  profileCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: 16,
    marginBottom: 14,
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  meta: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  roleBadge: {
    backgroundColor: Colors.successBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
  roleBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.successText,
  },
  menuCard: {
    backgroundColor: Colors.surface,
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
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  menuValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  campusValue: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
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
