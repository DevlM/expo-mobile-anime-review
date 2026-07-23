import { usersData } from '@/data/users';
import { feedsStore } from '@/stores/feedsStore';
import { profileStore } from '@/stores/profileStore';
import { useSelector } from '@tanstack/react-store';
import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const profileState = useSelector(profileStore);
  const feedState = useSelector(feedsStore);
  const currentUser = usersData.find(
    (user) => user.id === profileState.currentUserId,
  );
  const followingUsers = usersData.filter((user) =>
    profileState.followingIds.includes(user.id),
  );
  const reviewCount = feedState.items.filter(
    (review) => review.userId === profileState.currentUserId,
  ).length;
  const followersCount = usersData.filter(
    (user) =>
      user.id !== profileState.currentUserId &&
      profileState.followingIds.includes(user.id),
  ).length;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Image
            source={{ uri: currentUser?.avatarUrl }}
            style={styles.avatar}
          />
          <Text style={styles.username}>{currentUser?.username}</Text>
          <Text style={styles.bio}>{currentUser?.bio}</Text>
          <Text style={styles.favorite}>
            Anime préféré : {currentUser?.favoriteAnime}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{reviewCount}</Text>
            <Text style={styles.statLabel}>Reviews</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>
              {profileState.followingIds.length}
            </Text>
            <Text style={styles.statLabel}>Abonnements</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{followersCount}</Text>
            <Text style={styles.statLabel}>Abonnés</Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Abonnements</Text>
          {followingUsers.length > 0 ? (
            followingUsers.map((user) => (
              <View key={user.id} style={styles.userRow}>
                <View style={styles.userInfo}>
                  <Image
                    source={{ uri: user.avatarUrl }}
                    style={styles.smallAvatar}
                  />
                  <View>
                    <Text style={styles.userName}>{user.username}</Text>
                    <Text style={styles.userBio}>{user.favoriteAnime}</Text>
                  </View>
                </View>
                <Pressable style={styles.followButton}>
                  <Text style={styles.followButtonText}>Suivi</Text>
                </Pressable>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>Tu ne suis encore personne.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  content: { padding: 16, gap: 14 },
  heroCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  avatar: { width: 84, height: 84, borderRadius: 42, marginBottom: 12 },
  username: { fontSize: 22, fontWeight: '700', color: '#111' },
  bio: { marginTop: 6, textAlign: 'center', color: '#5b6472', fontSize: 14 },
  favorite: { marginTop: 8, color: '#2563eb', fontWeight: '600' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  statBox: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  statValue: { fontSize: 18, fontWeight: '700', color: '#111' },
  statLabel: { marginTop: 4, color: '#6b7280', fontSize: 12 },
  sectionCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 12,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  userInfo: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  smallAvatar: { width: 40, height: 40, borderRadius: 20 },
  userName: { fontWeight: '600', color: '#111' },
  userBio: { color: '#6b7280', fontSize: 12, marginTop: 2 },
  followButton: {
    backgroundColor: '#eef2ff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  followButtonText: { color: '#4f46e5', fontWeight: '600' },
  emptyText: { color: '#7f8c8d', fontSize: 14 },
});
