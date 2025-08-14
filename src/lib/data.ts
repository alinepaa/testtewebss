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
    bio: 'Adoro provocar com um olhar e uma taça de vinho. Busco alguém que não tenha medo de explorar novas sensações. Se você tiver uma pegada firme, já ganhou pontos. 🔥',
    interests: ['Vinho', 'Conversas ousadas', 'Massagens', 'Lingerie'],
    photos: ['https://i.imgpost.net/2025/08/14/CSrMT.png'],
    distance: 2,
  },
  {
    id: 2,
    name: 'Bruna',
    age: 27,
    bio: 'Séria no trabalho, mas fora dele a história é outra. Gosto de quem sabe conduzir o momento e não tem medo de experimentar. Sussurros no ouvido são meu ponto fraco.',
    interests: ['Dança', 'Fetiches', 'Sapatos de salto', 'Sussurros'],
    photos: ['https://i.imgpost.net/2025/08/14/CSrQd.png'],
    distance: 5,
  },
  {
    id: 3,
    name: 'Camila',
    age: 22,
    bio: 'Aventureira por natureza, tanto nas trilhas quanto entre quatro paredes. Gosto do inesperado e de um bom jogo de poder. Me amarre se for capaz.',
    interests: ['Aventura', 'Dominar', 'Brincadeiras com cordas', 'Adrenalina'],
    photos: ['https://i.imgpost.net/2025/08/14/CSrxR.png'],
    distance: 8,
  },
  {
    id: 4,
    name: 'Fernanda',
    age: 29,
    bio: 'Minha cozinha é um laboratório de sabores e sensações. Acredito que o corpo também é um prato a ser explorado. Adoro descobrir os pontos de prazer de um homem.',
    interests: ['Culinária', 'Beijos no pescoço', 'Explorar o corpo', 'Óleos de massagem'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvfD.png'],
    distance: 1,
  },
  {
    id: 5,
    name: 'Larissa',
    age: 26,
    bio: 'Tenho energia de sobra e gosto de usá-la de todas as formas. Se você aguentar meu ritmo, a recompensa será inesquecível. Gosto de suor e intensidade.',
    interests: ['Fitness', 'Pegada', 'Resistência', 'Praia à noite'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvgI.png'],
    distance: 3,
  },
  {
    id: 6,
    name: 'Amanda',
    age: 25,
    bio: 'A música me move e o rock corre nas minhas veias. Procuro um parceiro com atitude para noites barulhentas e manhãs silenciosas, só com o som das nossas respirações.',
    interests: ['Rock', 'Couro', 'Shows', 'Noites intensas'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvdE.png'],
    distance: 4,
  },
  {
    id: 7,
    name: 'Sofia',
    age: 23,
    bio: 'Geek, sim, e com fantasias que vão além dos livros. Que tal um role-play? Posso ser sua princesa ou sua vilã. Você decide o jogo.',
    interests: ['Jogos', 'Role-play', 'Fantasias', 'Cultura Pop'],
    photos: ['https://i.imgpost.net/2025/08/14/CSv8O.png'],
    distance: 6,
  },
  {
    id: 8,
    name: 'Luana',
    age: 28,
    bio: 'Viajante, colecionadora de histórias e de momentos picantes em lugares inusitados. Qual será a nossa próxima aventura proibida?',
    interests: ['Viagens', 'Lugares públicos', 'Aventura', 'Espontaneidade'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGc1.png'],
    distance: 10,
  },
  {
    id: 9,
    name: 'Beatriz',
    age: 30,
    bio: 'Gosto de estar no controle, tanto nos negócios quanto na intimidade. Um homem que sabe obedecer e me agradar tem meu total interesse.',
    interests: ['Dominar', 'Velas', 'Vinho', 'Inteligência'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGne.png'],
    distance: 7,
  },
  {
    id: 10,
    name: 'Mariana',
    age: 21,
    bio: 'Doce e carinhosa, mas com um lado selvagem que poucos conhecem. Adoro ser cuidada, mas também sei arranhar. Me chame de "baby girl".',
    interests: ['Animais', 'Carinho', 'Ser cuidada', 'Arranhões'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGab.png'],
    distance: 2.5,
  },
  {
    id: 11,
    name: 'Carolina',
    age: 26,
    bio: 'A arte é minha forma de expressão, e meu corpo é minha tela favorita. Gosto de transformar o prazer em uma obra-prima. Vamos criar algo belo e sujo juntos.',
    interests: ['Arte', 'Pintura corporal', 'Fotografia sensual', 'Exploração'],
    photos: ['https://i.imgpost.net/2025/08/14/CSl6i.png'],
    distance: 9,
  },
  {
    id: 12,
    name: 'Isabela',
    age: 28,
    bio: 'Apaixonada por palavras, tanto as ditas quanto as gemidas. Uma boa conversa suja me excita tanto quanto um toque bem dado. Conte-me seus segredos mais obscuros.',
    interests: ['Leitura', 'Dirty talk', 'Poesia Erótica', 'Intensidade'],
    photos: ['https://i.imgpost.net/2025/08/14/CSlBL.png'],
    distance: 12,
  },
  {
    id: 13,
    name: 'Gabriela',
    age: 25,
    bio: 'Cozinhar para alguém é meu jeito de seduzir. O prato principal? Você decide. O jantar pode começar na mesa e terminar em qualquer outro lugar da casa.',
    interests: ['Culinária', 'Vinho', 'Food play', 'Sedução'],
    photos: ['https://i.imgpost.net/2025/08/14/CSlKS.png'],
    distance: 4.5,
  },
];
