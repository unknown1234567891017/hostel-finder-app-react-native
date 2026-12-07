import React from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, Radius } from '../../constants/theme';
import { useHostly } from '../../context/HostlyContext';

export default function OwnerDashboardScreen() {
  const { ownerHostels, inquiries } = useHostly();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.portalLabel}>OWNER PORTAL</Text>
          <Text style={styles.title}>My Hostels ({ownerHostels.length})</Text>
        </View>

        <Pressable
          style={styles.addBtn}
          onPress={() => router.push('/(owner)/add-listing')}
        >
          <Text style={styles.addBtnText}>+ Add New</Text>
        </Pressable>
      </View>

      <FlatList
        data={ownerHostels}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const isApproved = item.status === 'Approved';
          const hostelInquiries = inquiries.filter((i) => i.hostelId === item.id);
          const inquiryCount =
            item.id === 'al-falah' ? Math.max(5, hostelInquiries.length) : hostelInquiries.length;

          return (
            <View style={styles.card}>
              <View style={styles.badgeRow}>
                {isApproved ? (
                  <>
                    <View style={styles.approvedBadge}>
                      <Text style={styles.approvedText}>✓ Live & Approved</Text>
                    </View>
                    <Text style={styles.roomsOpenText}>● Rooms Available</Text>
                  </>
                ) : (
                  <View style={styles.pendingBadge}>
                    <Text style={styles.pendingText}>
                      ⏳ Pending Admin Approval
                    </Text>
                  </View>
                )}
              </View>

              <Text style={styles.hostelName}>{item.name}</Text>

              {isApproved ? (
                <>
                  <Text style={styles.metaText}>
                    PKR {item.monthlyRent.toLocaleString()}/mo • {item.seatsLeft} Beds Open •{' '}
                    {item.views} Views
                  </Text>

                  <View style={styles.actionsRow}>
                    <Pressable
                      style={styles.editBtn}
                      onPress={() =>
                        Alert.alert(
                          'Listing Details',
                          `${item.name} is live at PKR ${item.monthlyRent.toLocaleString()}/mo.`
                        )
                      }
                    >
                      <Text style={styles.editBtnText}>Edit Listing</Text>
                    </Pressable>

                    <Pressable
                      style={styles.inqBtn}
                      onPress={() => router.push('/(owner)/inquiries')}
                    >
                      <Text style={styles.inqBtnText}>
                        Inquiries ({inquiryCount})
                      </Text>
                    </Pressable>
                  </View>
                </>
              ) : (
                <Text style={styles.metaText}>
                  {item.submittedAt || 'Submitted Oct 24'} • Under verification
                </Text>
              )}
            </View>
          );
        }}
      />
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
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 14,
  },
  portalLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 0.6,
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  addBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radius.pill,
  },
  addBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: 16,
    marginBottom: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  approvedBadge: {
    backgroundColor: Colors.successBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  approvedText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.successText,
  },
  roomsOpenText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.successText,
  },
  pendingBadge: {
    backgroundColor: Colors.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  pendingText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.accentText,
  },
  hostelName: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  editBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  inqBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inqBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
