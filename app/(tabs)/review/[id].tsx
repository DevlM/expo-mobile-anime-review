// app/review/[id].tsx
import { usersData } from '@/data/users';
import { feedsStore } from '@/stores/feedsStore';
import { profileStore, toggleFollow } from '@/stores/profileStore';
import { useSelector } from '@tanstack/react-store';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function ReviewDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [inputText, setInputText] = useState('');
  const profileState = useSelector(profileStore);

  const feedState = useSelector(feedsStore);
  const reviewId =
    typeof id === 'string' ? id : Array.isArray(id) ? id[0] : undefined;
  const initialReview = feedState.items.find((item) => item.id === reviewId);
  const [review, setReview] = useState(initialReview);
  const flatListRef = useRef<FlatList>(null);

  React.useEffect(() => {
    setReview(feedState.items.find((item) => item.id === reviewId));
  }, [feedState.items, reviewId]);

  if (!review) {
    return (
      <View style={styles.center}>
        <Text>Review introuvable.</Text>
      </View>
    );
  }

  const currentUser = usersData.find(
    (u) => u.id === profileState.currentUserId,
  );
  const reviewAuthor =
    review.getUser?.() || usersData.find((u) => u.id === review.userId);
  const isFollowing = reviewAuthor?.id
    ? profileState.followingIds.includes(reviewAuthor.id)
    : false;

  // 3. Fonction pour gérer le Like / Unlike
  const handleLike = () => {
    setReview((prev) => {
      if (!prev) return prev;
      const isLiked = prev.interactions.hasLiked;
      return {
        ...prev,
        interactions: {
          ...prev?.interactions,
          hasLiked: !isLiked,
          likesCount: isLiked
            ? prev.interactions.likesCount - 1
            : prev.interactions.likesCount + 1,
        },
      };
    });
  };

  const handleFollowToggle = () => {
    if (!reviewAuthor?.id) return;
    toggleFollow(reviewAuthor.id);
  };

  // 4. Fonction pour ouvrir le partage natif du smartphone
  const handleShare = async () => {
    try {
      await Share.share({
        message: `Découvre la review de ${reviewAuthor?.username} sur l'épisode ${review.anime.episodeNumber} de ${review.anime.title} ! ⭐ ${review.review.rating}/5`,
      });
    } catch (error) {
      console.log('Erreur de partage:', error);
    }
  };

  // 5. Fonction pour ajouter un nouveau commentaire au fil de discussion
  const handleAddComment = () => {
    if (!inputText.trim()) return;

    const newComment = {
      id: `com_${Date.now()}`, // Génère un identifiant unique temporaire
      createdAt: new Date().toISOString(),
      commentedByUserId: currentUser?.id || 'usr_99',
      content: inputText.trim(),
      // Ajout de la méthode helper si vos modèles de données l'utilisent, sinon le find s'en chargera
      getUser: () => currentUser,
    };

    setReview(
      (prev) =>
        prev && {
          ...prev,
          interactions: {
            ...prev.interactions,
            commentsCount: prev.interactions.commentsCount + 1,
          },
          comments: [...prev.comments, newComment],
        },
    );

    setInputText(''); // Vide le champ de saisie
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: review.anime.title,
          headerBackTitle: 'Retour',
          headerLeft: () => (
            <Pressable
              onPress={() => router.back()}
              style={styles.headerBackButton}
            >
              <Text style={styles.headerBackText}>←</Text>
            </Pressable>
          ),
        }}
      />

      <FlatList
        ref={flatListRef}
        data={review.comments}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: true })
        }
        ListHeaderComponent={
          <View style={styles.mainContent}>
            <Image
              source={{ uri: review.review.imageUrl || review.anime.posterUrl }}
              style={styles.posterImage}
            />

            {/* Infos Utilisateur */}
            <View style={styles.userRow}>
              <Image
                source={{ uri: reviewAuthor?.avatarUrl }}
                style={styles.avatar}
              />
              <View style={styles.userInfoBlock}>
                <Text style={styles.username}>{reviewAuthor?.username}</Text>
                <Text style={styles.date}>
                  Épisode {review.anime.episodeNumber} •{' '}
                  {review.anime.episodeTitle}
                </Text>
              </View>
              {reviewAuthor?.id !== currentUser?.id ? (
                <Pressable
                  onPress={handleFollowToggle}
                  style={[
                    styles.followButton,
                    isFollowing && styles.followingButton,
                  ]}
                >
                  <Text
                    style={[
                      styles.followButtonText,
                      isFollowing && styles.followingButtonText,
                    ]}
                  >
                    {isFollowing ? 'Abonné' : 'Suivre'}
                  </Text>
                </Pressable>
              ) : null}
            </View>

            {/* Note et Texte Complet */}
            <Text style={styles.rating}>
              Note : ⭐ {review.review.rating}/5
            </Text>
            <Text style={styles.fullContent}>{review.review.content}</Text>

            {/* BARRE D'ACTIONS (LIKE & PARTAGE) */}
            <View style={styles.actionRow}>
              <Pressable
                onPress={handleLike}
                style={[
                  styles.actionButton,
                  review.interactions.hasLiked && styles.likedButton,
                ]}
              >
                <Text style={styles.actionText}>
                  {review.interactions.hasLiked ? '❤️' : '🤍'}{' '}
                  {review.interactions.likesCount} Likes
                </Text>
              </Pressable>

              <Pressable onPress={handleShare} style={styles.actionButton}>
                <Text style={styles.actionText}>📤 Partager</Text>
              </Pressable>
            </View>

            {/* Séparateur section commentaires */}
            <Text style={styles.sectionTitle}>
              Discussion ({review.interactions.commentsCount})
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          // Résolution de l'utilisateur pour le commentaire
          const commentUser =
            item.getUser?.() ||
            usersData.find((u) => u.id === item.commentedByUserId);

          // Vérifie si le message provient de l'utilisateur actuellement connecté
          const isMe = item.commentedByUserId === currentUser?.id;

          return (
            <View
              style={[
                styles.commentContainer,
                isMe ? styles.myCommentContainer : styles.otherCommentContainer,
              ]}
            >
              {/* Afficher l'avatar à gauche uniquement pour les autres */}
              {!isMe && (
                <Image
                  source={{ uri: commentUser?.avatarUrl }}
                  style={styles.commentAvatar}
                />
              )}

              <View
                style={[
                  styles.commentBody,
                  isMe ? styles.myCommentBody : styles.otherCommentBody,
                ]}
              >
                {/* Afficher le pseudonyme uniquement pour les autres */}
                {!isMe && (
                  <Text style={styles.commentUser}>
                    {commentUser?.username}
                  </Text>
                )}
                <Text
                  style={[
                    styles.commentText,
                    isMe ? styles.myCommentText : styles.otherCommentText,
                  ]}
                >
                  {item.content}
                </Text>
              </View>

              {/* Afficher l'avatar à droite uniquement pour soi-même */}
              {isMe && (
                <Image
                  source={{ uri: currentUser?.avatarUrl }}
                  style={styles.myCommentAvatar}
                />
              )}
            </View>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.emptyComment}>
            Aucun commentaire. Lancez la conversation !
          </Text>
        }
      />

      {/* Zone de saisie d'un nouveau commentaire (UI fixe en bas) */}
      <View style={styles.inputBar}>
        <TextInput
          placeholder="Ajouter un commentaire..."
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          multiline
        />
        <Pressable
          style={[
            styles.sendButton,
            inputText.trim().length > 0
              ? styles.sendButtonActive
              : styles.sendButtonDisabled,
          ]}
          onPress={handleAddComment}
          disabled={!inputText.trim()}
        >
          <Text
            style={[
              styles.sendButtonText,
              inputText.trim().length > 0
                ? styles.sendButtonTextActive
                : styles.sendButtonTextDisabled,
            ]}
          >
            Envoyer
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  headerBackButton: {
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  headerBackText: {
    fontSize: 22,
    color: '#2563eb',
    fontWeight: '600',
  },
  listContent: { paddingBottom: 20 },
  mainContent: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  posterImage: {
    width: '100%',
    height: 240,
    borderRadius: 16,
    marginBottom: 14,
    backgroundColor: '#e5e7eb',
  },
  userRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  userInfoBlock: { flex: 1 },
  avatar: { width: 44, height: 44, borderRadius: 22, marginRight: 12 },
  username: { fontWeight: 'bold', fontSize: 16 },
  date: { color: '#666', fontSize: 13, marginTop: 2 },
  followButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#eef2ff',
    marginLeft: 8,
  },
  followingButton: { backgroundColor: '#dcfce7' },
  followButtonText: { color: '#4f46e5', fontWeight: '600', fontSize: 13 },
  followingButtonText: { color: '#15803d' },
  rating: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e67e22',
    marginBottom: 10,
  },
  fullContent: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 15,
  },
  actionRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
    paddingVertical: 10,
    marginBottom: 10,
    gap: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f2f6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  likedButton: { backgroundColor: '#ffeae9' },
  actionText: { fontWeight: '600', fontSize: 14, color: '#2f3542' },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    color: '#111',
  },
  commentCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    marginHorizontal: 12,
    marginVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  // ... Conservez vos autres styles et remplacez/ajoutez ceux-ci :
  commentContainer: {
    flexDirection: 'row',
    marginHorizontal: 12,
    marginVertical: 6,
    alignItems: 'flex-end',
  },
  myCommentContainer: {
    justifyContent: 'flex-end', // Aligne tout le bloc à droite
  },
  otherCommentContainer: {
    justifyContent: 'flex-start', // Aligne tout le bloc à gauche
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  myCommentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginLeft: 8,
  },
  commentBody: {
    padding: 12,
    borderRadius: 16,
    maxWidth: '75%', // Empêche le message de prendre toute la largeur de l'écran
  },
  myCommentBody: {
    backgroundColor: '#007aff', // Bleu iOS classique pour vos messages
    borderBottomRightRadius: 2, // Effet de bulle pointue du côté de l'avatar
  },
  otherCommentBody: {
    backgroundColor: '#fff', // Fond blanc pour les autres
    borderBottomLeftRadius: 2, // Effet de bulle pointue du côté de l'avatar
    borderWidth: 1,
    borderColor: '#eee',
  },
  commentUser: {
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 4,
    color: '#555',
  },
  commentText: {
    fontSize: 14,
    lineHeight: 18,
  },
  myCommentText: {
    color: '#fff', // Texte blanc sur fond bleu
  },
  otherCommentText: {
    color: '#222', // Texte sombre sur fond blanc
  },
  emptyComment: {
    textAlign: 'center',
    color: '#888',
    marginTop: 30,
    fontStyle: 'italic',
  },
  inputBar: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
    maxHeight: 80,
    backgroundColor: '#f8f9fa',
    fontSize: 15,
  },
  sendButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonActive: {
    backgroundColor: '#007aff', // Bleu dynamique actif
  },
  sendButtonDisabled: {
    backgroundColor: '#f1f2f6', // Gris neutre inactif
  },
  sendButtonText: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  sendButtonTextActive: {
    color: '#fff', // Écriture blanche quand actif
  },
  sendButtonTextDisabled: {
    color: '#a4b0be', // Écriture grisée quand inactif
  },
});
