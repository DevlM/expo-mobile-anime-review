import { IUser } from '@/types/user';
import { usersData } from './users';

interface IAnime {
  id: string;
  title: string;
  episodeNumber: number;
  episodeTitle: string;
  posterUrl: string;
}

interface IReview {
  rating: number;
  content: string;
  isSpoiler: boolean;
  imageUrl?: string;
}

interface IInteractions {
  likesCount: number;
  hasLiked: boolean;
  commentsCount: number;
}

export interface IComment {
  id: string;
  createdAt: string;
  commentedByUserId: string;
  getUser: () => IUser | undefined;
  content: string;
}

export type ICommentData = Omit<IComment, 'getUser'>;

export class CommentItem implements IComment {
  id: string;
  createdAt: string;
  commentedByUserId: string;
  content: string;

  constructor(data: Omit<IComment, 'getUser'>) {
    this.id = data.id;
    this.createdAt = data.createdAt;
    this.commentedByUserId = data.commentedByUserId;
    this.content = data.content;
  }

  getUser(): IUser | undefined {
    return usersData.find((user) => user.id === this.commentedByUserId);
  }
}

export interface IFeedItem {
  id: string;
  createdAt: string;
  userId: string;
  anime: IAnime;
  review: IReview;
  interactions: IInteractions;
  comments: IComment[];
  getUser: () => IUser | undefined;
}

export interface IFeedItemData {
  id: string;
  createdAt: string;
  userId: string;
  anime: IAnime;
  review: IReview;
  interactions: IInteractions;
  comments: ICommentData[];
}

export class FeedItem implements IFeedItem {
  id: string;
  createdAt: string;
  userId: string;
  anime: IAnime;
  review: IReview;
  interactions: IInteractions;
  comments: IComment[];

  constructor(data: IFeedItemData) {
    this.id = data.id;
    this.createdAt = data.createdAt;
    this.userId = data.userId;
    this.anime = data.anime;
    this.review = data.review;
    this.interactions = data.interactions;
    this.comments = data.comments.map((comment) => new CommentItem(comment));
  }

  getUser(): IUser | undefined {
    return usersData.find((user) => user.id === this.userId);
  }
}

const getAnimePosterUrl = (title: string) => {
  const safeTitle = title
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()
    .replace(/\s+/g, '-');

  return `https://picsum.photos/seed/${encodeURIComponent(safeTitle)}/600/900`;
};

const feedItemsData = [
  {
    id: 'rev_01j2a3b4c5',
    createdAt: '2026-07-23T12:00:00Z',
    userId: 'usr_99',
    anime: {
      id: 'ani_chainsaw_man',
      title: 'Chainsaw Man',
      episodeNumber: 12,
      episodeTitle: 'Le Katana vs la Tronçonneuse',
      posterUrl:
        'https://cdn.displate.com/artwork/2025-12-11/6964c526903f99b28e5262826d115394_9a65a8e764917eb1ece63a1193373942.jpg?speedsize=w_480',
    },
    review: {
      rating: 4.5,
      content:
        "Quelle fin de saison incroyable ! L'animation de MAPPA sur le combat final est tout simplement hallucinante. Le rythme était parfait et la mise en scène musicale m'a donné des frissons. Vivement la suite !",
      isSpoiler: false,
    },
    interactions: {
      likesCount: 142,
      hasLiked: false,
      commentsCount: 2,
    },
    comments: [
      {
        id: 'com_11',
        createdAt: '2026-07-23T12:15:00Z',
        commentedByUserId: 'usr_90',
        content:
          "Totalement d'accord avec toi, le sound design pendant le combat était fou !",
      },
      {
        id: 'com_12',
        createdAt: '2026-07-23T12:30:00Z',
        commentedByUserId: 'usr_44',
        content:
          "En tant que lecteur du manga, je trouve qu'ils ont sublimé l'œuvre originale.",
      },
    ],
  },
  {
    id: 'rev_02k4m5n6p7',
    createdAt: '2026-07-22T18:45:00Z',
    userId: 'usr_66',
    anime: {
      id: 'ani_one_piece',
      title: 'One Piece',
      episodeNumber: 1100,
      episodeTitle: 'Pouvoir mystique ! Le Gear 5 en action',
      posterUrl:
        'https://cdn.displate.com/artwork/2025-09-08/2424a2367fd6a705ed54ca481e12046c_6ba59f6d95ee87fbf313572a95dc1a9e.jpg?speedsize=w_480',
    },
    review: {
      rating: 5.0,
      content:
        "Historique. Toei Animation a mis tout son budget dans cet épisode et ça se voit. Les transitions cartoonesques sont tellement fidèles à l'esprit d'Oda. Je l'ai déjà regardé trois fois d'affilée.",
      isSpoiler: true,
    },
    interactions: {
      likesCount: 856,
      hasLiked: true,
      commentsCount: 1,
    },
    comments: [
      {
        id: 'com_21',
        createdAt: '2026-07-22T19:00:00Z',
        commentedByUserId: 'usr_33',
        content:
          "L'animation du Gear 5 restera gravée dans l'histoire des animés.",
      },
    ],
  },
  {
    id: 'rev_03x7y8z9a0',
    createdAt: '2026-07-21T14:20:00Z',
    userId: 'usr_44',
    anime: {
      id: 'ani_attack_on_titan',
      title: 'Attack on Titan',
      episodeNumber: 87,
      episodeTitle: "L'Aube de l'Humanité",
      posterUrl:
        'https://imgs.search.brave.com/Lo1MZ_OXgN9mR-HVH07Fe3NpPQNBscicKs4ZxCCXFhE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvZmVhdHVy/ZWQvYXR0YWNrLW9u/LXRpdGFuLXBpY3R1/cmVzLXVrNXh6ZDdn/bzVuYjAwc2ouanBn',
    },
    review: {
      rating: 4.8,
      content:
        "Le flash-back sur leur voyage à Mahr apporte tellement de mélancolie avant le Grand Terrassement. La fin de cet épisode donne des frissons d'effroi purs.",
      isSpoiler: false,
    },
    interactions: {
      likesCount: 423,
      hasLiked: false,
      commentsCount: 0,
    },
    comments: [],
  },
  {
    id: 'rev_04b1c2d3e4',
    createdAt: '2026-07-20T21:10:00Z',
    userId: 'usr_33',
    anime: {
      id: 'ani_jujutsu_kaisen',
      title: 'Jujutsu Kaisen',
      episodeNumber: 29,
      episodeTitle: 'Mort Prématurée',
      posterUrl:
        'https://imgs.search.brave.com/AkAcqbCw6tMvEWRRU1Xn6beXV99CAik6uPLgv_ACP_M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC8xLzUv/ZS8xODM4MjgtMTky/MHgxMDgwLWRlc2t0/b3AtMTA4MHAtanVq/dXRzdS1rYWlzZW4t/dHYtc2VyaWVzLWJh/Y2tncm91bmQuanBn',
    },
    review: {
      rating: 4.9,
      content:
        'Le combat entre Gojo et Toji est une masterclass absolue. MAPPA maîtrise les angles de caméra dynamiques à la perfection. La tension dramatique est palpable.',
      isSpoiler: true,
    },
    interactions: {
      likesCount: 612,
      hasLiked: false,
      commentsCount: 2,
    },
    comments: [
      {
        id: 'com_41',
        createdAt: '2026-07-20T21:30:00Z',
        commentedByUserId: 'usr_22',
        content:
          'Toji a brisé le monde de la sorcellerie en un seul combat, légendaire.',
      },
      {
        id: 'com_42',
        createdAt: '2026-07-20T22:00:00Z',
        commentedByUserId: 'usr_11',
        content: 'Le cri de Gojo à la fin... incroyable doublage.',
      },
    ],
  },
  {
    id: 'rev_05f5g6h7j8',
    createdAt: '2026-07-19T09:35:00Z',
    userId: 'usr_22',
    anime: {
      id: 'ani_demon_slayer',
      title: 'Demon Slayer',
      episodeNumber: 44,
      episodeTitle: 'Des liens connectés',
      posterUrl: getAnimePosterUrl('Demon Slayer'),
    },
    review: {
      rating: 4.7,
      content:
        "Ufotable repousse encore les limites de la 3D intégrée. La fluidité des mouvements de la danse du dieu du feu combinée aux fils de l'araignée est un régal visuel.",
      isSpoiler: false,
    },
    interactions: {
      likesCount: 310,
      hasLiked: true,
      commentsCount: 0,
    },
    comments: [],
  },
  {
    id: 'rev_06k9l0m1n2',
    createdAt: '2026-07-18T16:15:00Z',
    userId: 'usr_11',
    anime: {
      id: 'ani_eminence_in_shadow',
      title: 'The Eminence in Shadow',
      episodeNumber: 20,
      episodeTitle: 'Le plus grand des imposteurs',
      posterUrl: getAnimePosterUrl('The Eminence in Shadow'),
    },
    review: {
      rating: 4.2,
      content:
        "Le délire égocentrique du protagoniste principal atteint son paroxysme. C'est tellement nanar et tellement assumé que ça en devient un pur chef-d'œuvre de divertissement.",
      isSpoiler: false,
    },
    interactions: {
      likesCount: 89,
      hasLiked: false,
      commentsCount: 1,
    },
    comments: [
      {
        id: 'com_61',
        createdAt: '2026-07-18T17:00:00Z',
        commentedByUserId: 'usr_05',
        content: "I AM ATOMIC ! J'ai hurlé devant mon écran.",
      },
    ],
  },
  {
    id: 'rev_07p3q4r5s6',
    createdAt: '2026-07-17T23:05:00Z',
    userId: 'usr_05',
    anime: {
      id: 'ani_frieren',
      title: "Frieren: Beyond Journey's End",
      episodeNumber: 26,
      episodeTitle: 'La conquête du donjon',
      posterUrl: getAnimePosterUrl("Frieren: Beyond Journey's End"),
    },
    review: {
      rating: 5.0,
      content:
        'Une leçon de rythme et de narration. Le combat contre la réplique de Frieren montre à quel point la magie dans cet univers est stratégique et spectaculaire. Madhouse livre un travail parfait.',
      isSpoiler: true,
    },
    interactions: {
      likesCount: 540,
      hasLiked: false,
      commentsCount: 2,
    },
    comments: [
      {
        id: 'com_71',
        createdAt: '2026-07-17T23:30:00Z',
        commentedByUserId: 'usr_99',
        content: "C'est exactement ce qu'aurait fait Himmel.",
      },
      {
        id: 'com_72',
        createdAt: '2026-07-18T00:15:00Z',
        commentedByUserId: 'usr_90',
        content: "La bande son pendant le sort d'attaque final... frissons.",
      },
    ],
  },
  {
    id: 'rev_08t7u8v9w0',
    createdAt: '2026-07-16T11:50:00Z',
    userId: 'usr_90',
    anime: {
      id: 'ani_vinland_saga',
      title: 'Vinland Saga',
      episodeNumber: 24,
      episodeTitle: 'Fin du prologue',
      posterUrl: getAnimePosterUrl('Vinland Saga'),
    },
    review: {
      rating: 4.9,
      content:
        "La chute de l'épée, le cri de Thorfinn, l'évolution d'Askeladd. Ce final de la saison 1 est l'un des retournements de situation les plus tragiques et brillants de la décennie.",
      isSpoiler: false,
    },
    interactions: {
      likesCount: 295,
      hasLiked: true,
      commentsCount: 0,
    },
    comments: [],
  },
  {
    id: 'rev_09a1b2c3d4',
    createdAt: '2026-07-15T19:40:00Z',
    userId: 'usr_66',
    anime: {
      id: 'ani_solo_leveling',
      title: 'Solo Leveling',
      episodeNumber: 12,
      episodeTitle: 'Le réveil du monstre',
      posterUrl: getAnimePosterUrl('Solo Leveling'),
    },
    review: {
      rating: 4.4,
      content:
        "Le combat contre les chevaliers rouges était d'une violence jouissive. Le changement de classe de Jinwoo pose les bases d'une saison 2 qui va tout détruire sur son passage.",
      isSpoiler: true,
    },
    interactions: {
      likesCount: 418,
      hasLiked: false,
      commentsCount: 1,
    },
    comments: [
      {
        id: 'com_91',
        createdAt: '2026-07-15T20:00:00Z',
        commentedByUserId: 'usr_33',
        content: 'ARISE ! Le moment tant attendu est enfin là !',
      },
    ],
  },
];

export const feedsData: IFeedItem[] = feedItemsData.map(
  (feed) => new FeedItem(feed),
);
