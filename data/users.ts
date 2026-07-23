import { IUser } from '@/types/user';

const getAvatarUrl = (seed: string, size = 256) => {
  const normalizedSeed = seed.replace(/[^a-zA-Z0-9]/g, '');
  const hash = [...normalizedSeed].reduce(
    (acc, char) => acc + char.charCodeAt(0),
    0,
  );
  const imageIndex = (hash % 70) + 1;

  return `https://i.pravatar.cc/${size}?img=${imageIndex}`;
};

const createUser = (user: IUser) => ({
  avatarUrl: getAvatarUrl(user.id),
  ...user,
});

export const usersData: IUser[] = [
  createUser({
    id: 'usr_99',
    username: 'OtakuSensei',
    email: 'otaku.sensei@email.com',
    bio: "Chasseur de masterclass. Je note avec mon cœur, mais l'animation doit suivre. 🎬",
    favoriteAnime: 'Chainsaw Man',
    createdAt: '2025-01-15T08:30:00Z',
    updatedAt: '2026-05-12T14:22:00Z',
  }),
  createUser({
    id: 'usr_66',
    username: 'LuffyG5',
    email: 'rubber.king@email.com',
    bio: "Le roi des pirates, ce sera moi ! Fan inconditionnel des shonens des années 90 à aujourd'hui. 🍖",
    favoriteAnime: 'One Piece',
    createdAt: '2025-02-20T11:15:00Z',
    updatedAt: '2026-07-01T09:05:00Z',
    avatarUrl:
      'https://s4.anilist.co/file/anilistcdn/user/avatar/large/b6715701-Cd2C4zNWGSbj.png',
  }),
  createUser({
    id: 'usr_44',
    username: 'Mikasa_Ack',
    email: 'scarf.lover@email.com',
    bio: 'Le monde est cruel, mais aussi très beau. Team animation sombre et fins tragiques.',
    favoriteAnime: 'Attack on Titan',
    createdAt: '2025-03-05T17:45:00Z',
    updatedAt: '2026-04-18T11:30:00Z',
    avatarUrl:
      'https://s4.anilist.co/file/anilistcdn/user/avatar/large/b5825642-hh7W18hxDhb0.jpg',
  }),
  createUser({
    id: 'usr_33',
    username: 'GojoSatoru',
    email: 'honored.one@email.com',
    bio: "Ne t'inquiète pas, je suis le plus fort. Ici pour parler des meilleurs combats de l'histoire. ⚡",
    favoriteAnime: 'Jujutsu Kaisen',
    createdAt: '2025-04-12T10:00:00Z',
    updatedAt: '2026-06-25T16:40:00Z',
    avatarUrl: "https://s4.anilist.co/file/anilistcdn/user/avatar/large/b5111667-Q7bIuw9Y9dnn.png"
  }),
  createUser({
    id: 'usr_22',
    username: 'Zenitsu_Run',
    email: 'thunder.clap@email.com',
    bio: "Je crie beaucoup mais je dorme encore plus vite. Fan des visuels d'Ufotable. ⚡",
    favoriteAnime: 'Demon Slayer',
    createdAt: '2025-06-19T14:20:00Z',
    updatedAt: '2026-02-10T18:12:00Z',
  }),
  createUser({
    id: 'usr_11',
    username: 'ShadowGarden',
    email: 'cid.kagenou@email.com',
    bio: "Nous agissons dans l'ombre pour traquer la lumière... I. AM. ATOMIC. 🌌",
    favoriteAnime: 'The Eminence in Shadow',
    createdAt: '2025-08-01T22:05:00Z',
    updatedAt: '2026-07-15T23:50:00Z',
  }),
  createUser({
    id: 'usr_05',
    username: 'Frieren_Fan',
    email: 'mimic.hunter@email.com',
    bio: 'Collectionneuse de sorts inutiles et de bonnes histoires. Prenez votre temps pour savourer la vie. 🌸',
    favoriteAnime: "Frieren: Beyond Journey's End",
    createdAt: '2025-10-10T09:12:00Z',
    updatedAt: '2026-07-20T12:00:00Z',
  }),
  createUser({
    id: 'usr_90',
    username: 'VinlandSagaBoy',
    email: 'no.enemies@email.com',
    bio: "Je n'ai pas d'ennemis. Personne n'en a. Uniquement là pour les chefs-d'œuvre psychologiques et historiques. 🛡️",
    favoriteAnime: 'Vinland Saga',
    createdAt: '2025-11-02T16:30:00Z',
    updatedAt: '2026-05-30T08:15:00Z',
  }),
];
