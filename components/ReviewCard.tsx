// components/ReviewCard.tsx
import { IFeedItem } from '@/data/feeds';
import { feedsStore, toggleLike } from '@/stores/feedsStore';
import { useSelector } from '@tanstack/react-store';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export function ReviewCard({ review }: { review: IFeedItem }) {
  const router = useRouter();
  const feedState = useSelector(feedsStore);
  const [showSpoiler, setShowSpoiler] = useState(!review.review.isSpoiler);
  const currentReview =
    feedState.items.find((item) => item.id === review.id) ?? review;
  const isLiked = currentReview.interactions.hasLiked;
  const user = useMemo(() => review.getUser(), [review]);

  const handlePress = () => {
    // Redirection dynamique vers la page de détails avec l'ID
    router.push({
      pathname: '/review/[id]',
      params: { id: review.id },
    });
  };

  const handleLikeToggle = (event: any) => {
    event.stopPropagation();
    toggleLike(review.id);
  };

  return (
    <Pressable onPress={handlePress} style={styles.card}>
      {/* En-tête : Utilisateur et Note */}
      <View style={styles.header}>
        <Image source={{ uri: user?.avatarUrl }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.username}>{user?.username}</Text>
          <Text style={styles.animeInfo}>
            {review.anime.title} • Ép. {review.anime.episodeNumber}
          </Text>
        </View>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>⭐ {review.review.rating}</Text>
        </View>
      </View>

      {review.review.imageUrl || review.anime.posterUrl ? (
        <Image
          source={{ uri: review.review.imageUrl || review.anime.posterUrl }}
          style={styles.reviewImage}
        />
      ) : null}

      {/* Titre de l'épisode */}
      <Text style={styles.episodeTitle}>
        &quot;{review.anime.episodeTitle}&quot;
      </Text>

      {/* Contenu de la Review avec gestion du Spoiler */}
      <View style={styles.contentContainer}>
        {review.review.isSpoiler && !showSpoiler ? (
          <Pressable
            style={styles.spoilerBlock}
            onPress={() => setShowSpoiler(true)}
          >
            <Text style={styles.spoilerText}>
              ⚠️ SPOILER : Cliquez pour afficher
            </Text>
          </Pressable>
        ) : (
          <Text numberOfLines={3} style={styles.content}>
            {review.review.content}
          </Text>
        )}
      </View>

      {/* Barre d'interactions (Résumé) */}
      <View style={styles.footer}>
        <Pressable onPress={handleLikeToggle} style={styles.likeButton}>
          <Text style={[styles.footerText, isLiked && styles.likedText]}>
            {isLiked ? '❤️' : '🤍'} {currentReview.interactions.likesCount}{' '}
            Likes
          </Text>
        </Pressable>
        <Text style={styles.footerText}>
          💬 {review.interactions.commentsCount} Commentaires
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 12,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  userInfo: { flex: 1 },
  username: { fontWeight: 'bold', fontSize: 16 },
  animeInfo: { color: '#666', fontSize: 13, marginTop: 2 },
  ratingBadge: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ratingText: { fontWeight: 'bold', fontSize: 14 },
  reviewImage: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#e5e7eb',
  },
  episodeTitle: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#444',
    marginBottom: 8,
  },
  contentContainer: { marginBottom: 12 },
  content: { fontSize: 15, color: '#222', lineHeight: 20 },
  spoilerBlock: {
    backgroundColor: '#ffebe9',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ffc1bd',
  },
  spoilerText: { color: '#ff4d4d', fontWeight: 'bold', fontSize: 14 },
  footer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
    gap: 15,
    alignItems: 'center',
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: { color: '#555', fontWeight: '500' },
  likedText: { color: '#e11d48' },
});
