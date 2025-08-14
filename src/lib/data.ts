export interface Profile {
  id: number;
  name: string;
  age: number;
  bio: string;
  interests: string[];
  photos: string[];
  distance: number;
}

export const mockProfiles: Profile[] = [
  {
    id: 1,
    name: 'Jéssica',
    age: 24,
    bio: 'Amante de gatos, viciada em séries e procurando alguém para dividir uma pizza no sábado à noite. 🍕',
    interests: ['Viagens', 'Fotografia', 'Gatos', 'Netflix'],
    photos: ['https://placehold.co/600x800.png'],
    distance: 2,
  },
  {
    id: 2,
    name: 'Bruna',
    age: 27,
    bio: 'Advogada de dia, dançarina de noite. Adoro uma boa conversa e um bom vinho.',
    interests: ['Dança', 'Vinho', 'Música Eletrônica', 'Arte'],
    photos: ['https://placehold.co/600x800.png'],
    distance: 5,
  },
  {
    id: 3,
    name: 'Camila',
    age: 22,
    bio: 'Estudante de design, apaixonada por trilhas e acampamentos. Vamos descobrir um lugar novo juntos?',
    interests: ['Trilhas', 'Acampamento', 'Design', 'Yoga'],
    photos: ['https://placehold.co/600x800.png'],
    distance: 8,
  },
  {
    id: 4,
    name: 'Fernanda',
    age: 29,
    bio: 'Chef de cozinha. Acredito que o caminho para o coração é pelo estômago. 😉',
    interests: ['Culinária', 'Restaurantes', 'Cinema', 'Cachorros'],
    photos: ['https://placehold.co/600x800.png'],
    distance: 1,
  },
  {
    id: 5,
    name: 'Larissa',
    age: 26,
    bio: 'Personal trainer. Se você consegue acompanhar meu ritmo na academia, já tem meio caminho andado.',
    interests: ['Fitness', 'Corrida', 'Praia', 'Comida saudável'],
    photos: ['https://placehold.co/600x800.png'],
    distance: 3,
  },
];
