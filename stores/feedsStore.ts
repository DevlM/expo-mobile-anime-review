import { FeedItem, feedsData, IFeedItem, IFeedItemData } from '@/data/feeds';
import { Store } from '@tanstack/store';

interface FeedState {
  items: IFeedItem[];
}

export const feedsStore = new Store<FeedState>({
  items: feedsData,
});

export function addFeedItem(data: IFeedItemData) {
  feedsStore.setState((state) => ({
    ...state,
    items: [new FeedItem(data), ...state.items],
  }));
}

export function updateFeedItem(reviewId: string, data: Partial<IFeedItemData>) {
  feedsStore.setState((state) => ({
    ...state,
    items: state.items.map((item) => {
      if (item.id !== reviewId) return item;

      return new FeedItem({
        ...item,
        ...data,
        id: item.id,
        createdAt: item.createdAt,
        userId: item.userId,
        anime: {
          ...item.anime,
          ...(data.anime || {}),
        },
        review: {
          ...item.review,
          ...(data.review || {}),
        },
        interactions: {
          ...item.interactions,
          ...(data.interactions || {}),
        },
        comments: item.comments.map((comment) => ({
          ...comment,
          getUser: comment.getUser,
        })),
      });
    }),
  }));
}

export function toggleLike(reviewId: string) {
  feedsStore.setState((state) => ({
    ...state,
    items: state.items.map((item) => {
      if (item.id !== reviewId) return item;

      const isLiked = item.interactions.hasLiked;

      return new FeedItem({
        ...item,
        interactions: {
          ...item.interactions,
          hasLiked: !isLiked,
          likesCount: isLiked
            ? Math.max(0, item.interactions.likesCount - 1)
            : item.interactions.likesCount + 1,
        },
      });
    }),
  }));
}

export function deleteFeedItem(reviewId: string) {
  feedsStore.setState((state) => ({
    ...state,
    items: state.items.filter((item) => item.id !== reviewId),
  }));
}
