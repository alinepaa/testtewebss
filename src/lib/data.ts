
export interface Profile {
  id: number;
  name: string;
  age: number;
  bio: string;
  interests: string[];
  photos: string[];
  distance: number;
  isOnline: boolean;
  reviews: { text: string; author: string }[];
  availability: Record<string, string>;
  specialties: string[];
  likes: string[];
  dislikes: string[];
  faq: { question: string; answer: string }[];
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
    isOnline: true,
    reviews: [
        { text: 'Intensa e muito envolvente. Jéssica sabe como criar um clima inesquecível. Recomendo!', author: 'Carlos H.'},
        { text: 'Uma noite de muitas risadas e provocações. Exatamente o que eu procurava.', author: 'André P.'}
    ],
    availability: { 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde' },
    specialties: ['Jantar Romântico', 'Conversas Picantes', 'Experiência GFE', 'Massagem Sensual'],
    likes: ['Homens decididos', 'Vinho tinto', 'Lugares discretos', 'Inteligência e bom humor'],
    dislikes: ['Atrasos', 'Falta de higiene', 'Gente grudenta', 'Conversa fiada'],
    faq: [
        { question: 'Você atende em motel?', answer: 'Sim, podemos nos encontrar em um motel da sua escolha, desde que seja seguro e de boa qualidade.'},
        { question: 'O que é "Experiência GFE"?', answer: 'GFE significa "Girlfriend Experience". É um encontro onde a interação é mais íntima e carinhosa, simulando a cumplicidade de um namoro, mas com nossos limites e acordos.'}
    ]
  },
  {
    id: 2,
    name: 'Bruna',
    age: 27,
    bio: 'Séria no trabalho, mas fora dele a história é outra. Gosto de quem sabe conduzir o momento e não tem medo de experimentar. Sussurros no ouvido são meu ponto fraco.',
    interests: ['Dança', 'Fetiches', 'Sapatos de salto', 'Sussurros'],
    photos: ['https://i.imgpost.net/2025/08/14/CSrQd.png'],
    distance: 5,
    isOnline: false,
    reviews: [
        { text: 'A Bruna é uma caixinha de surpresas. Misteriosa e muito sedutora.', author: 'Ricardo S.'},
        { text: 'Uma mulher poderosa. Sabe o que quer e como conseguir. Noite incrível.', author: 'Fernando L.'}
    ],
    availability: { 'Quarta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite' },
    specialties: ['Acompanhante para Eventos', 'Noite de Fetiches', 'Sessão de Dominação', 'Dança Privada'],
    likes: ['Homens com atitude', 'Sapatos de salto', 'Sussurros no ouvido', 'Lugares sofisticados'],
    dislikes: ['Indecisão', 'Grosseria', 'Ciúmes', 'Pessoas controladoras'],
    faq: [
        { question: 'Você tem algum fetiche específico?', answer: 'Tenho vários! Adoro explorar fetiches com calçados, tecidos e alguns jogos de poder. Se você tiver algo em mente, podemos conversar abertamente sobre.'},
        { question: 'Podemos ir a um evento social?', answer: 'Claro! Adoro acompanhar em jantares, festas e eventos. Serei sua companhia perfeita, discreta e elegante.'}
    ]
  },
  {
    id: 3,
    name: 'Camila',
    age: 22,
    bio: 'Aventureira por natureza, tanto nas trilhas quanto entre quatro paredes. Gosto do inesperado e de um bom jogo de poder. Me amarre se for capaz.',
    interests: ['Aventura', 'Dominar', 'Brincadeiras com cordas', 'Adrenalina'],
    photos: ['https://i.imgpost.net/2025/08/14/CSrxR.png'],
    distance: 8,
    isOnline: true,
    reviews: [
        { text: 'Energia contagiante. A Camila topa tudo e torna o encontro super divertido e picante.', author: 'Leo M.'},
        { text: 'Se você gosta de emoção, a Camila é a escolha certa. Inesquecível!', author: 'Pedro G.'}
    ],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Tarde/Noite', 'Sábado': 'Dia todo', 'Domingo': 'Dia todo' },
    specialties: ['Aventura ao Ar Livre', 'Shibari (amarração)', 'Jogos de Dominação', 'Encontro com Adrenalina'],
    likes: ['Desafios', 'Espontaneidade', 'Natureza', 'Homens que me dominem (ou tentem)'],
    dislikes: ['Rotina', 'Preguiça', 'Falta de imaginação', 'Gente medrosa'],
    faq: [
        { question: 'O que é Shibari?', answer: 'É uma arte japonesa de amarração com cordas. Podemos explorar desde amarrações simples e sensuais até as mais complexas, sempre com segurança e consentimento.'},
        { question: 'O que seria um "encontro com adrenalina"?', answer: 'Pode ser qualquer coisa que saia da rotina! Desde um encontro em um lugar inusitado até uma aventura planejada. Vamos conversar e decidir juntos.'}
    ]
  },
  // ... (populando os outros perfis com dados similares)
  {
    id: 4,
    name: 'Fernanda',
    age: 29,
    bio: 'Minha cozinha é um laboratório de sabores e sensações. Acredito que o corpo também é um prato a ser explorado. Adoro descobrir os pontos de prazer de um homem.',
    interests: ['Culinária', 'Beijos no pescoço', 'Explorar o corpo', 'Óleos de massagem'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvfD.png'],
    distance: 1,
    isOnline: false,
    reviews: [{ text: "A Fernanda tem um toque mágico. O jantar foi incrível e a noite, melhor ainda.", author: "João V." }, { text: "Uma experiência para todos os sentidos. Recomendo muito.", author: "Rafael B." }],
    availability: { 'Terça': 'Noite', 'Quarta': 'Noite', 'Sábado': 'Noite' },
    specialties: ['Jantar Afrodisíaco', 'Massagem Relaxante', 'Food Play', 'Degustação de Vinhos'],
    likes: ['Conversa inteligente', 'Cozinhar a dois', 'Explorar sabores e corpos', 'Música ambiente'],
    dislikes: ['Pressa', 'Fast-food', 'Falta de apetite (para tudo)', 'Ignorância'],
    faq: [{ question: 'O que é Food Play?', answer: 'É a arte de usar alimentos como parte da sedução e do prazer. Chocolate, frutas, chantilly... a imaginação é o limite, sempre com higiene e diversão.' }]
  },
  {
    id: 5,
    name: 'Larissa',
    age: 26,
    bio: 'Tenho energia de sobra e gosto de usá-la de todas as formas. Se você aguentar meu ritmo, a recompensa será inesquecível. Gosto de suor e intensidade.',
    interests: ['Fitness', 'Pegada', 'Resistência', 'Praia à noite'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvgI.png'],
    distance: 3,
    isOnline: true,
    reviews: [{ text: 'Uau! A Larissa tem uma energia que não acaba. Prepare-se!', author: 'Bruno C.' }, { text: 'Para quem gosta de intensidade, é a mulher perfeita. Mal posso esperar pelo próximo.', author: 'Thiago F.' }],
    availability: { 'Segunda': 'Manhã/Noite', 'Quarta': 'Manhã/Noite', 'Sexta': 'Dia todo' },
    specialties: ['Treino a dois', 'Encontro na Praia', 'Noite Intensa', 'Companhia para Corridas'],
    likes: ['Homens ativos', 'Desafios físicos', 'Suor', 'Conversa direta'],
    dislikes: ['Sedentarismo', 'Reclamações', 'Gente mole', 'Desculpas'],
    faq: [{ question: 'Precisamos mesmo treinar?', answer: 'Não é obrigatório, mas se você gosta de se cuidar e tem um bom preparo, com certeza vamos nos dar muito bem em todos os sentidos!' }]
  },
  {
    id: 6,
    name: 'Amanda',
    age: 25,
    bio: 'A música me move e o rock corre nas minhas veias. Procuro um parceiro com atitude para noites barulhentas e manhãs silenciosas, só com o som das nossas respirações.',
    interests: ['Rock', 'Couro', 'Shows', 'Noites intensas'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvdE.png'],
    distance: 4,
    isOnline: false,
    reviews: [
        { text: 'A Amanda tem uma pegada incrível. Se você curte rock e mulheres com atitude, achou a pessoa certa.', author: 'Lucas R.' },
        { text: 'Fomos a um show e foi a melhor noite em muito tempo. Ela é demais!', author: 'Daniel A.' }
    ],
    availability: { 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite' },
    specialties: ['Acompanhante para Shows', 'Noite de Rock', 'Figurino de Couro', 'Bar com Sinuca'],
    likes: ['Atitude', 'Cerveja gelada', 'Jaqueta de couro', 'Música alta'],
    dislikes: ['Pagode', 'Gente fresca', 'Conversa chata', 'Falta de personalidade'],
    faq: [
        { question: 'Qual sua banda favorita?', answer: 'Difícil escolher uma! Gosto muito de Guns N\' Roses, Metallica, AC/DC... O bom e velho rock n\' roll. Qual a sua?' }
    ]
  },
  {
    id: 7,
    name: 'Sofia',
    age: 23,
    bio: 'Geek, sim, e com fantasias que vão além dos livros. Que tal um role-play? Posso ser sua princesa ou sua vilã. Você decide o jogo.',
    interests: ['Jogos', 'Role-play', 'Fantasias', 'Cultura Pop'],
    photos: ['https://i.imgpost.net/2025/08/14/CSv8O.png'],
    distance: 6,
    isOnline: true,
    reviews: [
        { text: 'A Sofia é super criativa e divertida. Entrou na brincadeira e tornou tudo mais excitante.', author: 'Matheus H.' },
        { text: 'A melhor noite de RPG da minha vida, e nem foi na mesa. ;) Recomendo!', author: 'Guilherme T.' }
    ],
    availability: { 'Terça': 'Noite', 'Quarta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite' },
    specialties: ['Role-playing (RPG)', 'Noite de Jogos', 'Fantasias Temáticas', 'Maratona de Séries'],
    likes: ['Criatividade', 'Bom humor', 'Jogos de tabuleiro e videogame', 'Homens inteligentes'],
    dislikes: ['Monotonia', 'Gente sem imaginação', 'Spoilers', 'Levar o jogo a sério demais'],
    faq: [
        { question: 'Você tem fantasias prontas?', answer: 'Tenho algumas sim! De personagens de jogos a temas clássicos. Mas também adoro criar algo novo se você tiver uma ideia.' }
    ]
  },
  {
    id: 8,
    name: 'Luana',
    age: 28,
    bio: 'Viajante, colecionadora de histórias e de momentos picantes em lugares inusitados. Qual será a nossa próxima aventura proibida?',
    interests: ['Viagens', 'Lugares públicos', 'Aventura', 'Espontaneidade'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGc1.png'],
    distance: 10,
    isOnline: false,
    reviews: [
        { text: 'Luana é a parceira de aventuras perfeita. Topou uma loucura e foi incrível.', author: 'Vinícius P.' },
        { text: 'Espontânea e divertida. O encontro foi leve e muito prazeroso.', author: 'Felipe D.' }
    ],
    availability: { 'Segunda': 'Noite', 'Quinta': 'Noite', 'Domingo': 'Tarde' },
    specialties: ['Aventura em Local Público', 'Companhia para Viagens', 'Encontro Surpresa', 'Exploração Urbana'],
    likes: ['Espontaneidade', 'Adrenalina', 'Boas histórias', 'Homens que topam tudo'],
    dislikes: ['Planejamento excessivo', 'Gente reclamona', 'Ficar em casa', 'Medo de arriscar'],
    faq: [
        { question: 'Você realmente topa encontros em lugares públicos?', answer: 'Com certeza! A emoção do proibido é excitante. Claro, sempre com bom senso e em locais que garantam nossa discrição e segurança.' }
    ]
  },
  {
    id: 9,
    name: 'Beatriz',
    age: 30,
    bio: 'Gosto de estar no controle, tanto nos negócios quanto na intimidade. Um homem que sabe obedecer e me agradar tem meu total interesse.',
    interests: ['Dominar', 'Velas', 'Vinho', 'Inteligência'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGne.png'],
    distance: 7,
    isOnline: true,
    reviews: [
        { text: 'Uma mulher de poder. Beatriz sabe o que faz e te leva junto. Experiência única.', author: 'Gustavo M.' },
        { text: 'Inteligente, dominadora e elegante. A combinação perfeita.', author: 'Eduardo C.' }
    ],
    availability: { 'Terça': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite' },
    specialties: ['Sessão de Dominação Leve', 'Conversa Intelectual', 'Degustação de Vinhos', 'Treinamento de Submissos'],
    likes: ['Obediência', 'Inteligência', 'Poder', 'Homens que sabem seu lugar'],
    dislikes: ['Insubordinação', 'Burrice', 'Teimosia', 'Falta de classe'],
    faq: [
        { question: 'Preciso ter experiência com dominação?', answer: 'Não necessariamente. Gosto de ensinar e guiar iniciantes. O mais importante é a vontade de se entregar e seguir minhas instruções.' }
    ]
  },
  {
    id: 10,
    name: 'Mariana',
    age: 21,
    bio: 'Doce e carinhosa, mas com um lado selvagem que poucos conhecem. Adoro ser cuidada, mas também sei arranhar. Me chame de "baby girl".',
    interests: ['Animais', 'Carinho', 'Ser cuidada', 'Arranhões'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGab.png'],
    distance: 2.5,
    isOnline: true,
    reviews: [
        { text: 'Mariana é um doce de pessoa, mas tem um fogo que surpreende. Adorei.', author: 'Igor L.' },
        { text: 'A combinação perfeita de fofura e safadeza. Ela sabe como agradar.', author: 'Caio F.' }
    ],
    availability: { 'Quarta': 'Tarde/Noite', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite' },
    specialties: ['Age Play (ddlg)', 'Noite de Carinho', 'Filme e "Pipoca"', 'Banho de Espuma a Dois'],
    likes: ['Carinho nas costas', 'Ser chamada de "princesa"', 'Cafuné', 'Mordidas leves'],
    dislikes: ['Voz alta', 'Grosseria', 'Frieza', 'Falta de atenção'],
    faq: [
        { question: 'Como funciona o Age Play?', answer: 'É uma dinâmica onde eu assumo um papel mais infantil e você o de cuidador (Daddy). É uma troca baseada em carinho, proteção e cumplicidade, mas com um toque picante. Podemos conversar mais sobre os detalhes.' }
    ]
  },
  {
    id: 11,
    name: 'Carolina',
    age: 26,
    bio: 'A arte é minha forma de expressão, e meu corpo é minha tela favorita. Gosto de transformar o prazer em uma obra-prima. Vamos criar algo belo e sujo juntos.',
    interests: ['Arte', 'Pintura corporal', 'Fotografia sensual', 'Exploração'],
    photos: ['https://i.imgpost.net/2025/08/14/CSl6i.png'],
    distance: 9,
    isOnline: false,
    reviews: [],
    availability: {},
    specialties: [],
    likes: [],
    dislikes: [],
    faq: []
  },
  {
    id: 12,
    name: 'Isabela',
    age: 28,
    bio: 'Apaixonada por palavras, tanto as ditas quanto as gemidas. Uma boa conversa suja me excita tanto quanto um toque bem dado. Conte-me seus segredos mais obscuros.',
    interests: ['Leitura', 'Dirty talk', 'Poesia Erótica', 'Intensidade'],
    photos: ['https://i.imgpost.net/2025/08/14/CSlBL.png'],
    distance: 12,
    isOnline: true,
    reviews: [],
    availability: {},
    specialties: [],
    likes: [],
    dislikes: [],
    faq: []
  },
  {
    id: 13,
    name: 'Gabriela',
    age: 25,
    bio: 'Cozinhar para alguém é meu jeito de seduzir. O prato principal? Você decide. O jantar pode começar na mesa e terminar em qualquer outro lugar da casa.',
    interests: ['Culinária', 'Vinho', 'Food play', 'Sedução'],
    photos: ['https://i.imgpost.net/2025/08/14/CSlKS.png'],
    distance: 4.5,
    isOnline: false,
    reviews: [],
    availability: {},
    specialties: [],
    likes: [],
    dislikes: [],
    faq: []
  },
  {
    id: 14,
    name: 'Letícia',
    age: 26,
    bio: 'Apaixonada por adrenalina e noites sem fim. Procuro alguém que acompanhe meu ritmo e não tenha medo de se jogar. Topa uma aventura?',
    interests: ['Balada', 'Viagens', 'Adrenalina', 'Espontaneidade'],
    photos: ['https://i.imgpost.net/2025/08/14/CSNkf.png'],
    distance: 5,
    isOnline: true,
    reviews: [],
    availability: {},
    specialties: [],
    likes: [],
    dislikes: [],
    faq: []
  },
  {
    id: 15,
    name: 'Nicole',
    age: 23,
    bio: 'Tatuadora e amante da arte. Meu corpo é uma tela e quero encontrar alguém para pintar novas histórias. Gosto de intensidade e conversas profundas.',
    interests: ['Tatuagem', 'Arte', 'Música', 'Intensidade'],
    photos: ['https://i.imgpost.net/2025/08/14/CSNOm.png'],
    distance: 8,
    isOnline: false,
    reviews: [],
    availability: {},
    specialties: [],
    likes: [],
    dislikes: [],
    faq: []
  },
  {
    id: 16,
    name: 'Valentina',
    age: 29,
    bio: 'Chef de cozinha nas horas vagas e especialista em criar momentos deliciosos. Uma boa conversa e um bom vinho são os melhores afrodisíacos. O resto, a gente descobre.',
    interests: ['Gastronomia', 'Vinho', 'Conversas Profundas', 'Sedução'],
    photos: ['https://i.imgpost.net/2025/08/14/CSNzX.png'],
    distance: 1.5,
    isOnline: true,
    reviews: [],
    availability: {},
    specialties: [],
    likes: [],
    dislikes: [],
    faq: []
  },
  {
    id: 17,
    name: 'Eduarda',
    age: 22,
    bio: 'Estudante de moda com uma paixão secreta por fetiches e jogos de poder. Se você souber apreciar os detalhes, vai descobrir meu lado mais submisso.',
    interests: ['Moda', 'Fetiches', 'Submissão', 'Sapatos'],
    photos: ['https://i.imgpost.net/2025/08/14/CSNAB.png'],
    distance: 6,
    isOnline: true,
    reviews: [],
    availability: {},
    specialties: [],
    likes: [],
    dislikes: [],
    faq: []
  },
  {
    id: 18,
    name: 'Clara',
    age: 27,
    bio: 'A dança liberta meu corpo e minha mente. Procuro um parceiro que saiba conduzir e se deixar levar. A noite pode começar com salsa e terminar com nossos corpos em sintonia.',
    interests: ['Dança', 'Música Latina', 'Conexão', 'Noites quentes'],
    photos: ['https://i.imgpost.net/2025/08/14/CSWIz.png'],
    distance: 3.5,
    isOnline: false,
    reviews: [],
    availability: {},
    specialties: [],
    likes: [],
    dislikes: [],
    faq: []
  },
  {
    id: 19,
    name: 'Heloísa',
    age: 24,
    bio: 'Fotógrafa, apaixonada por registrar a beleza nos lugares mais inesperados. Acredito que a intimidade é uma arte. Deixe-me capturar seu melhor ângulo.',
    interests: ['Fotografia', 'Arte', 'Exploração Urbana', 'Intimidade'],
    photos: ['https://i.imgpost.net/2025/08/14/CSWXq.png'],
    distance: 11,
    isOnline: true,
    reviews: [],
    availability: {},
    specialties: [],
    likes: [],
    dislikes: [],
    faq: []
  },
  {
    id: 20,
    name: 'Manuela',
    age: 31,
    bio: 'Empresária, decidida e que sabe o que quer. Gosto de homens que me desafiem intelectualmente durante o dia e se rendam aos meus desejos à noite. ',
    interests: ['Negócios', 'Poder', 'Vinhos', 'Inteligência'],
    photos: ['https://i.imgpost.net/2025/08/14/CSWNh.png'],
    distance: 9,
    isOnline: false,
    reviews: [],
    availability: {},
    specialties: [],
    likes: [],
    dislikes: [],
    faq: []
  },
];

    