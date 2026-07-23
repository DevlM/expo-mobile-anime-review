import { usersData } from '@/data/users';
import { feedsStore } from '@/stores/feedsStore';
import { profileStore, setProfile } from '@/stores/profileStore';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSelector } from '@tanstack/react-store';
import React, { useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { z } from 'zod';

const profileSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, 'Le pseudo est requis')
    .max(24, 'Le pseudo est trop long'),
  bio: z
    .string()
    .trim()
    .max(160, 'La bio ne peut pas dépasser 160 caractères')
    .optional()
    .or(z.literal('')),
  favoriteAnime: z
    .string()
    .trim()
    .max(40, 'Le nom de l’anime est trop long')
    .optional()
    .or(z.literal('')),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfileScreen() {
  const profileState = useSelector(profileStore);
  const feedState = useSelector(feedsStore);
  const [isEditing, setIsEditing] = useState(false);

  const currentUser = useMemo(() => {
    const fromStore = profileState.profile;
    if (fromStore) return fromStore;

    return usersData.find((user) => user.id === profileState.currentUserId);
  }, [profileState.currentUserId, profileState.profile]);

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

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    mode: 'onChange',
    defaultValues: {
      username: currentUser?.username ?? '',
      bio: currentUser?.bio ?? '',
      favoriteAnime: currentUser?.favoriteAnime ?? '',
    },
  });

  useEffect(() => {
    if (currentUser) {
      reset({
        username: currentUser.username,
        bio: currentUser.bio ?? '',
        favoriteAnime: currentUser.favoriteAnime ?? '',
      });
      setProfile(currentUser);
    }
  }, [currentUser, reset]);

  const toggleEdit = () => {
    if (isEditing && currentUser) {
      reset({
        username: currentUser.username,
        bio: currentUser.bio ?? '',
        favoriteAnime: currentUser.favoriteAnime ?? '',
      });
    }

    setIsEditing((prev) => !prev);
  };

  const onSubmit = (values: ProfileFormValues) => {
    if (!currentUser) return;

    const updatedUser = {
      ...currentUser,
      username: values.username.trim(),
      bio: values.bio?.trim() || '',
      favoriteAnime: values.favoriteAnime?.trim() || '',
      updatedAt: new Date().toISOString(),
    };

    const userIndex = usersData.findIndex((user) => user.id === currentUser.id);
    if (userIndex >= 0) {
      usersData[userIndex] = updatedUser;
    }

    setProfile(updatedUser);
    setIsEditing(false);
  };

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
          <Pressable onPress={toggleEdit} style={styles.editButton}>
            <Text style={styles.editButtonText}>
              {isEditing ? 'Annuler' : 'Modifier'}
            </Text>
          </Pressable>

          {isEditing ? (
            <View style={styles.editForm}>
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Pseudo</Text>
                <Controller
                  control={control}
                  name="username"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={styles.input}
                      value={value}
                      onChangeText={onChange}
                      placeholder="Pseudo"
                    />
                  )}
                />
                {errors.username ? (
                  <Text style={styles.errorText}>
                    {errors.username.message}
                  </Text>
                ) : null}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Bio</Text>
                <Controller
                  control={control}
                  name="bio"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={styles.input}
                      value={value}
                      onChangeText={onChange}
                      placeholder="Bio"
                      multiline
                    />
                  )}
                />
                {errors.bio ? (
                  <Text style={styles.errorText}>{errors.bio.message}</Text>
                ) : null}
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Anime préféré</Text>
                <Controller
                  control={control}
                  name="favoriteAnime"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={styles.input}
                      value={value}
                      onChangeText={onChange}
                      placeholder="Anime préféré"
                    />
                  )}
                />
                {errors.favoriteAnime ? (
                  <Text style={styles.errorText}>
                    {errors.favoriteAnime.message}
                  </Text>
                ) : null}
              </View>

              <Pressable
                style={[
                  styles.saveButton,
                  !isValid && styles.saveButtonDisabled,
                ]}
                onPress={handleSubmit(onSubmit)}
                disabled={!isValid}
              >
                <Text style={styles.saveButtonText}>Enregistrer</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <Text style={styles.username}>{currentUser?.username}</Text>
              <Text style={styles.bio}>{currentUser?.bio}</Text>
              <Text style={styles.favorite}>
                Anime préféré : {currentUser?.favoriteAnime}
              </Text>
            </>
          )}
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
  editButton: {
    alignSelf: 'flex-end',
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#eef2ff',
  },
  editButtonText: { color: '#4f46e5', fontWeight: '600', fontSize: 12 },
  editForm: { width: '100%', marginTop: 6, gap: 8 },
  fieldGroup: { width: '100%', gap: 6 },
  label: { fontWeight: '600', color: '#374151' },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  saveButton: {
    alignSelf: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#2563eb',
  },
  saveButtonDisabled: { backgroundColor: '#93c5fd' },
  saveButtonText: { color: '#fff', fontWeight: '600' },
  errorText: { color: '#dc2626', fontSize: 12 },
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
