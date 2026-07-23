import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { z } from 'zod';

import { addFeedItem, feedsStore, updateFeedItem } from '@/stores/feedsStore';
import { profileStore } from '@/stores/profileStore';
import { useSelector } from '@tanstack/react-store';

const reviewSchema = z.object({
  title: z.string().trim().min(1, 'Le nom de l’anime est requis'),
  episodeTitle: z.string().trim().min(1, 'Le titre de l’épisode est requis'),
  episodeNumber: z
    .string()
    .trim()
    .min(1, 'Le numéro de l’épisode est requis')
    .refine((value) => /^\d+$/.test(value), 'Le numéro doit être un entier'),
  rating: z
    .string()
    .trim()
    .min(1, 'La note est requise')
    .refine(
      (value) => /^\d+(?:[.,]\d{1,2})?$/.test(value),
      'La note doit être un nombre valide',
    )
    .transform((value) => value.replace(',', '.')),
  imageUrl: z.string().trim().optional().or(z.literal('')),
  content: z.string().trim().min(1, 'Le contenu de la review est requis'),
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

export default function NewReviewScreen() {
  const router = useRouter();
  const { mode, reviewId } = useLocalSearchParams<{
    mode?: string;
    reviewId?: string;
  }>();
  const profileState = useSelector(profileStore);
  const feedState = useSelector(feedsStore);
  const currentUserId = profileState.currentUserId;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    mode: 'onChange',
    defaultValues: {
      title: '',
      episodeTitle: '',
      episodeNumber: '',
      rating: '',
      imageUrl: '',
      content: '',
    },
  });

  useEffect(() => {
    if (mode !== 'edit' || !reviewId) return;

    const existingReview = feedState.items.find((item) => item.id === reviewId);
    if (!existingReview) return;

    reset({
      title: existingReview.anime.title,
      episodeTitle: existingReview.anime.episodeTitle,
      episodeNumber: String(existingReview.anime.episodeNumber),
      rating: String(existingReview.review.rating),
      imageUrl: existingReview.review.imageUrl || '',
      content: existingReview.review.content,
    });
  }, [feedState.items, mode, reviewId, reset]);

  const onSubmit = (values: ReviewFormValues) => {
    const safeTitle = values.title.trim();
    const safeEpisodeTitle = values.episodeTitle.trim();
    const parsedEpisodeNumber = Number(values.episodeNumber);
    const parsedRating = Number(values.rating);

    if (mode === 'edit' && reviewId) {
      updateFeedItem(reviewId, {
        anime: {
          id: `ani_${safeTitle.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
          title: safeTitle,
          episodeNumber: Number.isFinite(parsedEpisodeNumber)
            ? parsedEpisodeNumber
            : 1,
          episodeTitle: safeEpisodeTitle,
          posterUrl: `https://picsum.photos/seed/${encodeURIComponent(safeTitle)}/600/900`,
        },
        review: {
          rating: Number.isFinite(parsedRating) ? parsedRating : 5,
          content: values.content.trim(),
          isSpoiler: false,
          imageUrl: values.imageUrl?.trim() || undefined,
        },
      });
    } else {
      addFeedItem({
        id: `rev_${Date.now()}`,
        createdAt: new Date().toISOString(),
        userId: currentUserId,
        anime: {
          id: `ani_${safeTitle.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
          title: safeTitle,
          episodeNumber: Number.isFinite(parsedEpisodeNumber)
            ? parsedEpisodeNumber
            : 1,
          episodeTitle: safeEpisodeTitle,
          posterUrl: `https://picsum.photos/seed/${encodeURIComponent(safeTitle)}/600/900`,
        },
        review: {
          rating: Number.isFinite(parsedRating) ? parsedRating : 5,
          content: values.content.trim(),
          isSpoiler: false,
          imageUrl: values.imageUrl?.trim() || undefined,
        },
        interactions: {
          likesCount: 0,
          hasLiked: false,
          commentsCount: 0,
        },
        comments: [],
      });
    }

    reset();
    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </Pressable>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Nouvelle review</Text>
          <Text style={styles.subtitle}>
            Partage ton dernier épisode visionné
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.formContent}>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Nom de l’anime</Text>
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChange}
                placeholder="Ex : One Piece"
              />
            )}
          />
          {errors.title ? (
            <Text style={styles.errorText}>{errors.title.message}</Text>
          ) : null}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Titre de l’épisode</Text>
          <Controller
            control={control}
            name="episodeTitle"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChange}
                placeholder="Ex : Le Gear 5 en action"
              />
            )}
          />
          {errors.episodeTitle ? (
            <Text style={styles.errorText}>{errors.episodeTitle.message}</Text>
          ) : null}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Numéro de l’épisode</Text>
          <Controller
            control={control}
            name="episodeNumber"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChange}
                keyboardType="numeric"
                placeholder="Ex : 1100"
              />
            )}
          />
          {errors.episodeNumber ? (
            <Text style={styles.errorText}>{errors.episodeNumber.message}</Text>
          ) : null}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Note / 5</Text>
          <Controller
            control={control}
            name="rating"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChange}
                keyboardType="decimal-pad"
                placeholder="Ex : 4.8"
              />
            )}
          />
          {errors.rating ? (
            <Text style={styles.errorText}>{errors.rating.message}</Text>
          ) : null}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Image de la review (URL)</Text>
          <Controller
            control={control}
            name="imageUrl"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChange}
                placeholder="https://..."
              />
            )}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Ton avis</Text>
          <Controller
            control={control}
            name="content"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, styles.textArea]}
                value={value}
                onChangeText={onChange}
                placeholder="Décris ce qui t’a marqué..."
                multiline
                numberOfLines={8}
              />
            )}
          />
          {errors.content ? (
            <Text style={styles.errorText}>{errors.content.message}</Text>
          ) : null}
        </View>

        <Pressable
          style={[styles.submitButton, !isValid && styles.submitButtonDisabled]}
          onPress={handleSubmit(onSubmit)}
          disabled={!isValid}
        >
          <Text style={styles.submitButtonText}>Publier la review</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#edf0f5',
  },
  backButton: {
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 12,
  },
  backButtonText: {
    fontSize: 22,
    color: '#2563eb',
    fontWeight: '600',
  },
  headerContent: { flex: 1 },
  title: { fontSize: 20, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 13, color: '#6b7280', marginTop: 2 },
  formContent: { padding: 16, paddingBottom: 32 },
  fieldGroup: { marginBottom: 16 },
  label: { fontWeight: '600', color: '#374151', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
    fontSize: 15,
  },
  textArea: { minHeight: 140, textAlignVertical: 'top' },
  submitButton: {
    marginTop: 8,
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitButtonDisabled: { backgroundColor: '#93c5fd' },
  submitButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  errorText: {
    color: '#dc2626',
    fontSize: 12,
    marginTop: 6,
  },
});
