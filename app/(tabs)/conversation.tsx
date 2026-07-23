import { feedsData } from '@/data/feeds';
import { usersData } from '@/data/users';
import { Link } from 'expo-router';
import React from 'react';
import {
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface ConversationItem {
  id: string;
  title: string;
  subtitle: string;
  unreadCount: number;
  lastMessageAt: string;
  feedId: string;
  participantName: string;
}

const mockConversations: ConversationItem[] = [
  {
    id: 'conv_01',
    title: 'Chainsaw Man',
    subtitle: 'Le combat final était vraiment incroyable 👀',
    unreadCount: 2,
    lastMessageAt: '2026-07-23T12:30:00Z',
    feedId: 'rev_01j2a3b4c5',
    participantName: 'OtakuSensei',
  },
  {
    id: 'conv_02',
    title: 'One Piece',
    subtitle: 'Le Gear 5 m’a laissé sans voix',
    unreadCount: 1,
    lastMessageAt: '2026-07-22T19:10:00Z',
    feedId: 'rev_02k4m5n6p7',
    participantName: 'LuffyG5',
  },
  {
    id: 'conv_03',
    title: 'Frieren',
    subtitle: 'On peut discuter du dernier épisode quand tu veux',
    unreadCount: 0,
    lastMessageAt: '2026-07-21T00:10:00Z',
    feedId: 'rev_07p3q4r5s6',
    participantName: 'Frieren_Fan',
  },
];

function formatTime(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ConversationScreen() {
  const conversations = mockConversations.map((conversation) => {
    const feed = feedsData.find((item) => item.id === conversation.feedId);
    const participant = usersData.find(
      (user) => user.username === conversation.participantName,
    );

    return {
      ...conversation,
      feedTitle: feed?.anime.title ?? conversation.title,
      participantAvatar: participant?.avatarUrl,
    };
  });

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Conversations</Text>
        <Text style={styles.headerSubtitle}>
          Les discussions autour des feeds que tu suis
        </Text>
      </View>

      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Link
            href={{ pathname: '/review/[id]', params: { id: item.feedId } }}
            asChild
          >
            <Pressable style={styles.card}>
              <View style={styles.cardTop}>
                <View style={styles.titleBlock}>
                  <Text style={styles.title}>{item.feedTitle}</Text>
                  <Text style={styles.participant}>
                    @{item.participantName}
                  </Text>
                </View>
                <Text style={styles.time}>
                  {formatTime(item.lastMessageAt)}
                </Text>
              </View>

              <Text style={styles.subtitle}>{item.subtitle}</Text>

              <View style={styles.footer}>
                <Text style={styles.footerText}>Ouvrir la discussion</Text>
                {item.unreadCount > 0 ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.unreadCount}</Text>
                  </View>
                ) : null}
              </View>
            </Pressable>
          </Link>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              Aucune conversation pour le moment.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#edf0f5',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
  },
  headerSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#7f8c8d',
  },
  listContent: {
    padding: 12,
    gap: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#eceff4',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  participant: {
    marginTop: 2,
    fontSize: 12,
    color: '#6b7280',
  },
  time: {
    fontSize: 12,
    color: '#94a3b8',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: '#4b5563',
  },
  footer: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#2563eb',
    fontWeight: '600',
  },
  badge: {
    backgroundColor: '#ef4444',
    borderRadius: 999,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  emptyState: {
    paddingTop: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: '#7f8c8d',
    fontSize: 15,
  },
});
