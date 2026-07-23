import { Store } from '@tanstack/store';

interface ProfileState {
  currentUserId: string;
  followingIds: string[];
}

export const profileStore = new Store<ProfileState>({
  currentUserId: 'usr_99',
  followingIds: ['usr_66', 'usr_44', 'usr_33'],
});

export function toggleFollow(userId: string) {
  profileStore.setState((state) => {
    const isFollowing = state.followingIds.includes(userId);

    return {
      ...state,
      followingIds: isFollowing
        ? state.followingIds.filter((id) => id !== userId)
        : [...state.followingIds, userId],
    };
  });
}
