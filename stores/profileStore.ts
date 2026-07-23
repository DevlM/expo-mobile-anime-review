import { IUser } from '@/types/user';
import { Store } from '@tanstack/store';

interface ProfileState {
  currentUserId: string;
  followingIds: string[];
  profile: IUser | null;
}

export const profileStore = new Store<ProfileState>({
  currentUserId: 'usr_99',
  followingIds: ['usr_66', 'usr_44', 'usr_33'],
  profile: null,
});

export function setProfile(profile: IUser) {
  profileStore.setState((state) => ({
    ...state,
    profile,
  }));
}

export function updateProfile(profile: Partial<IUser>) {
  profileStore.setState((state) => ({
    ...state,
    profile: state.profile ? { ...state.profile, ...profile } : null,
  }));
}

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
