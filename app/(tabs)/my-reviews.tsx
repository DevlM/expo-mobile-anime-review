import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { deleteFeedItem, feedsStore } from '@/stores/feedsStore';
import { profileStore } from '@/stores/profileStore';
import { useSelector } from '@tanstack/react-store';

export default function MyReviewsScreen() {
  const router = useRouter();
  const profileState = useSelector(profileStore);
  const feedState = useSelector(feedsStore);

  const myReviews = feedState.items.filter(
    (review) => review.userId === profileState.currentUserId,
  );

  const handleEdit = (reviewId: string) => {
    router.push({
      pathname: '/(tabs)/new-review',
      params: { mode: 'edit', reviewId },
    });
  };

  const handleDelete = (reviewId: string) => {
    Alert.alert('Supprimer la review', 'Cette action est irréversible.', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => deleteFeedItem(reviewId),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>Mes reviews</Text>
        <Text style={styles.subtitle}>Gère tes publications</Text>
      </View>

      <FlatList
        data={myReviews}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Aucune review publiée</Text>
            <Text style={styles.emptyText}>
              Crée ta première review depuis l’onglet “Créer”.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardContent}>
              <Text style={styles.animeTitle}>{item.anime.title}</Text>
              <Text style={styles.episodeTitle}>
                Ép. {item.anime.episodeNumber} • {item.anime.episodeTitle}
              </Text>
              <Text style={styles.reviewText} numberOfLines={3}>
                {item.review.content}
              </Text>
            </View>

            <View style={styles.actionsRow}>
              <Pressable
                style={styles.editButton}
                onPress={() => handleEdit(item.id)}
              >
                <Text style={styles.editButtonText}>Modifier</Text>
              </Pressable>
              <Pressable
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.deleteButtonText}>Supprimer</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#edf0f5',
  },
  title: { fontSize: 22, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 13, color: '#6b7280', marginTop: 4 },
  listContent: { padding: 12, paddingBottom: 24 },
  emptyState: {
    marginTop: 32,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
  emptyText: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 6,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  cardContent: { marginBottom: 12 },
  animeTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  episodeTitle: { fontSize: 13, color: '#6b7280', marginTop: 4 },
  reviewText: { fontSize: 14, color: '#374151', marginTop: 8, lineHeight: 20 },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  editButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#eff6ff',
  },
  editButtonText: { color: '#2563eb', fontWeight: '600' },
  deleteButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#fef2f2',
  },
  deleteButtonText: { color: '#dc2626', fontWeight: '600' },
});
