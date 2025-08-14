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
    photos: ['https://i.imgpost.net/2025/08/14/CSrMT.png'],
    distance: 2,
  },
  {
    id: 2,
    name: 'Bruna',
    age: 27,
    bio: 'Advogada de dia, dançarina de noite. Adoro uma boa conversa e um bom vinho.',
    interests: ['Dança', 'Vinho', 'Música Eletrônica', 'Arte'],
    photos: ['https://i.imgpost.net/2025/08/14/CSrQd.png'],
    distance: 5,
  },
  {
    id: 3,
    name: 'Camila',
    age: 22,
    bio: 'Estudante de design, apaixonada por trilhas e acampamentos. Vamos descobrir um lugar novo juntos?',
    interests: ['Trilhas', 'Acampamento', 'Design', 'Yoga'],
    photos: ['https://i.imgpost.net/2025/08/14/CSrxR.png'],
    distance: 8,
  },
  {
    id: 4,
    name: 'Fernanda',
    age: 29,
    bio: 'Chef de cozinha. Acredito que o caminho para o coração é pelo estômago. 😉',
    interests: ['Culinária', 'Restaurantes', 'Cinema', 'Cachorros'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvfD.png'],
    distance: 1,
  },
  {
    id: 5,
    name: 'Larissa',
    age: 26,
    bio: 'Personal trainer. Se você consegue acompanhar meu ritmo na academia, já tem meio caminho andado.',
    interests: ['Fitness', 'Corrida', 'Praia', 'Comida saudável'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvgI.png'],
    distance: 3,
  },
  {
    id: 6,
    name: 'Amanda',
    age: 25,
    bio: 'Música é minha paixão. Toco violão e adoro shows de rock. Qual sua banda favorita?',
    interests: ['Música', 'Rock', 'Shows', 'Violão'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvdE.png'],
    distance: 4,
  },
  {
    id: 7,
    name: 'Sofia',
    age: 23,
    bio: 'Geek com orgulho. Fã de jogos de tabuleiro, RPG e maratonas de filmes de fantasia.',
    interests: ['Jogos', 'RPG', 'Filmes', 'Cultura Pop'],
    photos: ['https://i.imgpost.net/2025/08/14/CSv8O.png'],
    distance: 6,
  },
  {
    id: 8,
    name: 'Luana',
    age: 28,
    bio: 'Viajante do mundo. Acabei de voltar do Sudeste Asiático. Próximo destino? Quem sabe com você.',
    interests: ['Viagens', 'Mochilão', 'Culturas', 'Aventura'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGc1.png'],
    distance: 10,
  },
  {
    id: 9,
    name: 'Beatriz',
    age: 30,
    bio: 'Empresária focada, mas que sabe a hora de relaxar com um bom drink e ótima companhia.',
    interests: ['Negócios', 'Happy Hour', 'Desenvolvimento Pessoal', 'Jantar'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGne.png'],
    distance: 7,
  },
  {
    id: 10,
    name: 'Mariana',
    age: 21,
    bio: 'Estudante de veterinária e mãe de 3 cachorros. Se não gosta de animais, nem continue.',
    interests: ['Animais', 'Cachorros', 'Natureza', 'Voluntariado'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGab.png'],
    distance: 2.5,
  },
  {
    id: 11,
    name: 'Carolina',
    age: 26,
    bio: 'Artista plástica. Encontro inspiração nas pequenas coisas da vida e em conversas profundas.',
    interests: ['Arte', 'Pintura', 'Museus', 'Café'],
    photos: ['https://i.imgpost.net/2025/08/14/CSl6i.png'],
    distance: 9,
  },
  {
    id: 12,
    name: 'Isabela',
    age: 28,
    bio: 'Apaixonada por literatura e noites chuvosas. Vamos tomar um café e falar sobre a vida?',
    interests: ['Leitura', 'Livros', 'Café', 'Poesia'],
    photos: ['https://i.imgpost.net/2025/08/14/CSlBL.png'],
    distance: 12,
  },
  {
    id: 13,
    name: 'Gabriela',
    age: 25,
    bio: 'Adoro experimentar novas receitas e cozinhar para os amigos. Me convide para um jantar que eu levo o vinho!',
    interests: ['Culinária', 'Vinho', 'Amigos', 'Receitas'],
    photos: ['https://i.imgpost.net/2025/08/14/CSlKS.png'],
    distance: 4.5,
  },
];
