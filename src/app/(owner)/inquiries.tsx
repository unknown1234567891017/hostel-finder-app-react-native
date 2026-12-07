import React from 'react';
import { FlatList, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius } from '../../constants/theme';
import { useHostly } from '../../context/HostlyContext';

export default function OwnerInquiriesTabScreen() {
  const { inquiries } = useHostly();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Student Inquiries ({inquiries.length})</Text>
      </View>

      <FlatList
        data={inquiries}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.topRow}>
              <Text style={styles.studentName}>{item.studentName}</Text>
              <View
                style={[
                  styles.statusBadge,
                  item.status === 'Replied' && styles.repliedBadge,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    item.status === 'Replied' && styles.repliedText,
                  ]}
                >
                  {item.status}
                </Text>
              </View>
            </View>

            <Text style={styles.messageText}>&quot;{item.message}&quot;</Text>

            <View style={styles.actionsRow}>
              <Pressable
                style={styles.callBtn}
                onPress={() => Linking.openURL('tel:03313331440')}
              >
                <Ionicons name="call" size={14} color={Colors.textPrimary} />
                <Text style={styles.callBtnText}>Call Student</Text>
              </Pressable>

              <Pressable
                style={styles.waBtn}
                onPress={() => Linking.openURL('https://wa.me/923313331440')}
              >
                <Ionicons name="logo-whatsapp" size={14} color="#FFFFFF" />
                <Text style={styles.waBtnText}>WhatsApp</Text>
              </Pressable>
            </View>
          </View>
        )}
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
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 12,
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    color: Colors.textPrimary,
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
    padding: 14,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  studentName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  statusBadge: {
    backgroundColor: Colors.accentLight,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  repliedBadge: {
    backgroundColor: Colors.successBg,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.accentText,
  },
  repliedText: {
    color: Colors.successText,
  },
  messageText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  callBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  waBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    backgroundColor: Colors.whatsapp,
    borderRadius: Radius.md,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
