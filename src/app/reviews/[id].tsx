import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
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

export default function RatingsReviewsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { hostels, addReview } = useHostly();
  const hostel = hostels.find((h) => h.id === id) || hostels[0];

  const [selectedStars, setSelectedStars] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmitReview = () => {
    if (!comment.trim()) {
      Alert.alert('Review Empty', 'Please share your experience before submitting.');
      return;
    }
    addReview(hostel.id, selectedStars, comment);
    setComment('');
    Alert.alert('Thank You!', 'Your verified student review has been published.');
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
          <Pressable style={styles.backRow} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={18} color={Colors.textPrimary} />
            <Text style={styles.backText}>Back to {hostel.name}</Text>
          </Pressable>

          <View style={styles.headerRow}>
            <Text style={styles.title}>Student Reviews</Text>
            <View style={styles.overallBadge}>
              <Ionicons name="star" size={16} color={Colors.accent} />
              <Text style={styles.overallText}>
                {hostel.rating.toFixed(1)} / 5
              </Text>
            </View>
          </View>

          {hostel.reviews.map((rev) => (
            <View key={rev.id} style={styles.reviewCard}>
              <View style={styles.reviewTop}>
                <Text style={styles.authorText}>
                  {rev.author} ({rev.program})
                </Text>
                <View style={styles.starsRow}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Ionicons
                      key={star}
                      name={star <= Math.round(rev.rating) ? 'star' : 'star-outline'}
                      size={13}
                      color={Colors.accent}
                    />
                  ))}
                </View>
              </View>
              <Text style={styles.reviewComment}>{rev.comment}</Text>
            </View>
          ))}

          <View style={styles.writeCard}>
            <Text style={styles.writeTitle}>
              Write Your Review (Verified Student)
            </Text>

            <View style={styles.starSelector}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Pressable
                  key={star}
                  onPress={() => setSelectedStars(star)}
                  hitSlop={6}
                >
                  <Ionicons
                    name={star <= selectedStars ? 'star' : 'star-outline'}
                    size={26}
                    color={Colors.accent}
                  />
                </Pressable>
              ))}
            </View>

            <TextInput
              style={styles.textArea}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              value={comment}
              onChangeText={setComment}
              placeholder="Share your experience about WiFi speed, cleanliness, food quality, and owner behavior..."
              placeholderTextColor={Colors.textMuted}
            />

            <Pressable style={styles.submitBtn} onPress={handleSubmitReview}>
              <Text style={styles.submitText}>Submit Review</Text>
            </Pressable>
          </View>

          <Text style={styles.footerNote}>
            Only registered student accounts can submit ratings (Decision D5).
          </Text>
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
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 32,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  backText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  overallBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  overallText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.accentText,
  },
  reviewCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: 14,
    marginBottom: 12,
  },
  reviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  authorText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewComment: {
    fontSize: 13,
    lineHeight: 19,
    color: Colors.textSecondary,
  },
  writeCard: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: Radius.lg,
    padding: 16,
    marginTop: 6,
    marginBottom: 14,
  },
  writeTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: 10,
  },
  starSelector: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  textArea: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: 12,
    minHeight: 88,
    fontSize: 13,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  footerNote: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 16,
  },
});
