

export interface Profile {
  id: number;
  name: string;
  age: number;
  bio: string;
  interests: string[];
  photos: string[];
  distance: number;
  isOnline: boolean;
  isHot: boolean;
  reviews: { text: string; author: string }[];
  availability: Partial<Record<'Segunda' | 'Terça' | 'Quarta' | 'Quinta' | 'Sexta' | 'Sábado' | 'Domingo', string>>;
  specialties: string[];
  likes: string[];
  dislikes: string[];
  faq: { question: string; answer: string }[];
}

export const pricingOptions = [
    { id: '1', hours: 1, price: 49.90 },
    { id: '2', hours: 2, price: 99.90 },
    { id: '3', hours: 5, price: 149.90 }
];

export const mockProfiles: Profile[] = [
  {
    id: 34,
    name: 'Isadora',
    age: 20,
    bio: 'Sou a garota dos seus sonhos mais selvagens, pronta para tornar qualquer noite inesquecível. Gosto de ir direto ao ponto, com muita intensidade e prazer. Se você está procurando uma experiência real, sem enrolação, me chame. Vamos pular a parte chata e ir direto para a diversão.',
    interests: ['Intensidade', 'Prazer sem limites', 'Noites quentes', 'Conexão real'],
    photos: [
      'https://i.imgpost.net/2025/08/20/CteWu.png',
      'https://i.imgpost.net/2025/08/20/CtnpT.jpg',
      'https://i.imgpost.net/2025/08/20/CtnUd.jpg'
    ],
    distance: 4,
    isOnline: true,
    isHot: true,
    reviews: [
        { text: 'A Isadora é incrível! Direta, divertida e sabe exatamente o que fazer para a noite ser perfeita. Recomendo 100%.', author: 'Anônimo'},
        { text: 'Sem palavras. Foi a melhor experiência que já tive. O encontro foi real, intenso e valeu cada centavo.', author: 'Anônimo'}
    ],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Dia todo', 'Domingo': 'Dia todo' },
    specialties: ['Jantar com final feliz', 'Sexo sem rodeios', 'Beijo grego', 'Massagem sensual completa', 'Fetiches a realizar', 'Noite inteira de prazer'],
    likes: ['Homens decididos e com pegada', 'Ir direto ao ponto', 'Explorar novas sensações', 'Prazer sem tabus'],
    dislikes: ['Conversa fiada', 'Indecisão', 'Falta de higiene', 'Gente que enrola'],
    faq: [
        { question: 'O encontro é garantido mesmo?', answer: 'Sim! Ao finalizar o agendamento e a confirmação, nosso encontro está 100% garantido. Sem "vamos ver", sem bolo. É real.'},
        { question: 'Podemos fazer algo que não está na lista?', answer: 'Claro! A lista é apenas um ponto de partida. Estou aberta a realizar suas fantasias. Vamos conversar sobre elas durante o agendamento.'},
        { question: 'Preciso criar uma conta?', answer: 'Você criará um acesso rápido ao final do agendamento para poder conversar comigo e gerenciar os detalhes do nosso encontro. É simples e rápido.'}
    ]
  },
  {
    id: 1,
    name: 'Jéssica',
    age: 24,
    bio: 'Não estou aqui para joguinhos. Se você me escolher, esteja preparado para uma noite sem preliminares chatas e direto ao ponto. Gosto de pegada, de dominar e de ver você implorando por mais. Minha especialidade é fazer você esquecer seu próprio nome.',
    interests: ['Dominação', 'Sexo sem rodeios', 'Lingerie', 'Olhos vendados'],
    photos: ['https://i.imgpost.net/2025/08/14/CSrMT.png'],
    distance: 2,
    isOnline: true,
    isHot: true,
    reviews: [
        { text: 'Intensa e muito envolvente. Jéssica sabe como criar um clima inesquecível. Recomendo!', author: 'Carlos H.'},
        { text: 'Uma noite de muitas provocações e pegada forte. Exatamente o que eu procurava.', author: 'André P.'}
    ],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde' },
    specialties: ['Jantar Romântico', 'Conversas Picantes', 'Experiência GFE', 'Massagem Sensual', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Homens decididos', 'Vinho tinto', 'Lugares discretos', 'Pegada forte'],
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
    bio: 'Adoro homens que sabem obedecer. Sussurros no ouvido são só o começo. Se você se comportar bem, talvez eu deixe você beijar meus pés. Se for mau, a punição será deliciosa. Minha cama, minhas regras.',
    interests: ['Fetiches', 'Dominação Leve', 'Adoração aos pés', 'Sussurros no ouvido'],
    photos: ['https://i.imgpost.net/2025/08/14/CSrQd.png'],
    distance: 5,
    isOnline: false,
    isHot: true,
    reviews: [
        { text: 'A Bruna é uma caixinha de surpresas. Misteriosa e muito sedutora.', author: 'Ricardo S.'},
        { text: 'Uma mulher poderosa. Sabe o que quer e como conseguir. Noite incrível.', author: 'Fernando L.'}
    ],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Tarde' },
    specialties: ['Acompanhante para Eventos', 'Noite de Fetiches', 'Sessão de Dominação', 'Dança Privada', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Homens com atitude', 'Sapatos de salto', 'Sussurros no ouvido', 'Ordens e obediência'],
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
    bio: 'Gosto de adrenalina, de lugares inusitados e de homens que não têm medo de se arriscar. Me amarre se for capaz, mas saiba que eu sempre viro o jogo e tomo o controle. A noite promete fortes emoções.',
    interests: ['Shibari (cordas)', 'Sexo selvagem', 'Lugares inusitados', 'Inversão de papéis'],
    photos: ['https://i.imgpost.net/2025/08/14/CSrxR.png'],
    distance: 8,
    isOnline: true,
    isHot: true,
    reviews: [
        { text: 'Energia contagiante. A Camila topa tudo e torna o encontro super divertido e picante.', author: 'Leo M.'},
        { text: 'Se você gosta de emoção, a Camila é a escolha certa. Inesquecível!', author: 'Pedro G.'}
    ],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Tarde/Noite', 'Quarta': 'Tarde', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Dia todo', 'Domingo': 'Dia todo' },
    specialties: ['Aventura ao Ar Livre', 'Shibari (amarração)', 'Jogos de Dominação', 'Encontro com Adrenalina', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Desafios', 'Espontaneidade', 'Sexo intenso', 'Homens que me dominem (ou tentem)'],
    dislikes: ['Rotina', 'Preguiça', 'Falta de imaginação', 'Gente medrosa'],
    faq: [
        { question: 'O que é Shibari?', answer: 'É uma arte japonesa de amarração com cordas. Podemos explorar desde amarrações simples e sensuais até as mais complexas, sempre com segurança e consentimento.'},
        { question: 'O que seria um "encontro com adrenalina"?', answer: 'Pode ser qualquer coisa que saia da rotina! Desde um encontro em um lugar inusitado até uma aventura planejada. Vamos conversar e decidir juntos.'}
    ]
  },
  {
    id: 4,
    name: 'Fernanda',
    age: 29,
    bio: 'Sou especialista em transformar um simples encontro em um banquete de pecados. Minha especialidade é usar o corpo para explorar cada centímetro do seu. Prepare-se para ser a sobremesa.',
    interests: ['Massagem corporal', 'Beijos no pescoço', 'Food Play', 'Óleos de massagem'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvfD.png'],
    distance: 1,
    isOnline: false,
    isHot: true,
    reviews: [{ text: "A Fernanda tem um toque mágico. A noite foi uma experiência para todos os sentidos.", author: "João V." }, { text: "Uma experiência para todos os sentidos. Recomendo muito.", author: "Rafael B." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Tarde', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Tarde' },
    specialties: ['Jantar Afrodisíaco', 'Massagem Relaxante', 'Food Play', 'Degustação de Vinhos', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Explorar sabores e corpos', 'Beijos molhados', 'Sussurros', 'Toques suaves'],
    dislikes: ['Pressa', 'Fast-food', 'Falta de apetite (para tudo)', 'Ignorância'],
    faq: [{ question: 'O que é Food Play?', answer: 'É a arte de usar alimentos como parte da sedução e do prazer. Chocolate, frutas, chantilly... a imaginação é o limite, sempre com higiene e diversão.' }]
  },
  {
    id: 5,
    name: 'Larissa',
    age: 26,
    bio: 'Tenho uma energia que não acaba e gosto de usá-la na cama até te deixar sem fôlego. Se você aguentar meu ritmo intenso a noite toda, a recompensa será ver o sol nascer enquanto recuperamos as forças. Ou não.',
    interests: ['Intensidade', 'Pegada forte', 'Sexo a noite toda', 'Posições diferentes'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvgI.png'],
    distance: 3,
    isOnline: true,
    isHot: true,
    reviews: [{ text: 'Uau! A Larissa tem uma energia que não acaba. Prepare-se!', author: 'Bruno C.' }, { text: 'Para quem gosta de intensidade, é a mulher perfeita. Mal posso esperar pelo próximo.', author: 'Thiago F.' }],
    availability: { 'Segunda': 'Manhã/Noite', 'Terça': 'Manhã', 'Quarta': 'Manhã/Noite', 'Quinta': 'Manhã', 'Sexta': 'Dia todo', 'Sábado': 'Dia todo', 'Domingo': 'Tarde/Noite' },
    specialties: ['Treino a dois', 'Encontro na Praia', 'Noite Intensa', 'Companhia para Corridas', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Homens com fôlego', 'Desafios físicos', 'Suor', 'Sexo selvagem'],
    dislikes: ['Sedentarismo', 'Reclamações', 'Gente mole', 'Desculpas'],
    faq: [{ question: 'Precisamos mesmo treinar?', answer: 'Não é obrigatório, mas se você gosta de se cuidar e tem um bom preparo, com certeza vamos nos dar muito bem em todos os sentidos!' }]
  },
  {
    id: 6,
    name: 'Amanda',
    age: 25,
    bio: 'Atitude, couro e pegada forte. Procuro um parceiro que não se assuste com uma mulher que sabe o que quer e que goste de uma boa briga... na cama. Vamos testar seus limites.',
    interests: ['Couro e látex', 'Algemas', 'Noites intensas', 'Sexo selvagem'],
    photos: ['https://i.imgpost.net/2025/08/14/CSvdE.png'],
    distance: 4,
    isOnline: false,
    isHot: true,
    reviews: [
        { text: 'A Amanda tem uma pegada incrível. Se você curte mulheres com atitude, achou a pessoa certa.', author: 'Lucas R.' },
        { text: 'Fomos a um show e foi a melhor noite em muito tempo. Ela é demais!', author: 'Daniel A.' }
    ],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Tarde', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Noite' },
    specialties: ['Acompanhante para Shows', 'Noite de Rock', 'Figurino de Couro', 'Bar com Sinuca', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Atitude', 'Pegada forte', 'Jaqueta de couro', 'Sexo intenso'],
    dislikes: ['Pagode', 'Gente fresca', 'Conversa chata', 'Falta de personalidade'],
    faq: [
        { question: 'Qual sua banda favorita?', answer: 'Difícil escolher uma! Gosto muito de Guns N\' Roses, Metallica, AC/DC... O bom e velho rock n\' roll. Qual a sua?' }
    ]
  },
  {
    id: 7,
    name: 'Sofia',
    age: 23,
    bio: 'Minhas fantasias não estão só nos livros. Que tal um role-play onde eu sou a vilã e você o herói que eu vou corromper? Você decide o jogo, mas eu faço as regras e a punição.',
    interests: ['Role-play erótico', 'Fantasias temáticas', 'Figurinos sensuais', 'Dominação'],
    photos: ['https://i.imgpost.net/2025/08/14/CSv8O.png'],
    distance: 6,
    isOnline: true,
    isHot: true,
    reviews: [
        { text: 'A Sofia é super criativa e divertida. Entrou na brincadeira e tornou tudo mais excitante.', author: 'Matheus H.' },
        { text: 'A melhor noite de roleplay da minha vida, e nem foi na mesa. ;) Recomendo!', author: 'Guilherme T.' }
    ],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Tarde', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde/Noite' },
    specialties: ['Role-playing (RPG)', 'Noite de Jogos', 'Fantasias Temáticas', 'Maratona de Séries', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Criatividade', 'Fantasias ousadas', 'Jogos de sedução', 'Homens que entram na brincadeira'],
    dislikes: ['Monotonia', 'Gente sem imaginação', 'Spoilers', 'Levar o jogo a sério demais'],
    faq: [
        { question: 'Você tem fantasias prontas?', answer: 'Tenho algumas sim! De personagens de jogos a temas clássicos. Mas também adoro criar algo novo se você tiver uma ideia.' }
    ]
  },
  {
    id: 8,
    name: 'Luana',
    age: 28,
    bio: 'A emoção do proibido é o meu maior fetiche. Um beco escuro, o banco de trás do carro ou o provador de uma loja. Qual será nossa próxima aventura secreta e ofegante?',
    interests: ['Sexo em público', 'Adrenalina', 'Espontaneidade', 'Aventura'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGc1.png'],
    distance: 10,
    isOnline: false,
    isHot: true,
    reviews: [
        { text: 'Luana é a parceira de aventuras perfeita. Topou uma loucura e foi incrível.', author: 'Vinícius P.' },
        { text: 'Espontânea e divertida. O encontro foi leve e muito prazeroso.', author: 'Felipe D.' }
    ],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Tarde', 'Quinta': 'Noite', 'Sexta': 'Dia todo', 'Sábado': 'Dia todo', 'Domingo': 'Tarde' },
    specialties: ['Aventura em Local Público', 'Companhia para Viagens', 'Encontro Surpresa', 'Exploração Urbana', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Espontaneidade', 'Adrenalina', 'Lugares inusitados', 'Homens que topam tudo'],
    dislikes: ['Planejamento excessivo', 'Gente reclamona', 'Ficar em casa', 'Medo de arriscar'],
    faq: [
        { question: 'Você realmente topa encontros em lugares públicos?', answer: 'Com certeza! A emoção do proibido é excitante. Claro, sempre com bom senso e em locais que garantam nossa discrição e segurança.' }
    ]
  },
  {
    id: 9,
    name: 'Beatriz',
    age: 30,
    bio: 'Gosto de estar no controle. Un homem de joelhos, seguindo cada ordem minha, é a visão que me agrada. Se você for um bom garoto e obedecer direitinho, talvez eu te recompense como merece.',
    interests: ['Dominação (Femdom)', 'Velas e cera', 'Obediência', 'Jogos de poder'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGne.png'],
    distance: 7,
    isOnline: true,
    isHot: true,
    reviews: [
        { text: 'Uma mulher de poder. Beatriz sabe o que faz e te leva junto. Experiência única.', author: 'Gustavo M.' },
        { text: 'Inteligente, dominadora e elegante. A combinação perfeita.', author: 'Eduardo C.' }
    ],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde' },
    specialties: ['Sessão de Dominação Leve', 'Conversa com ordens', 'Adoração de Pés', 'Treinamento de Submissos', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Obediência', 'Controle', 'Poder', 'Homens que sabem seu lugar'],
    dislikes: ['Insubordinação', 'Burrice', 'Teimosia', 'Falta de classe'],
    faq: [
        { question: 'Preciso ter experiência com dominação?', answer: 'Não necessariamente. Gosto de ensinar e guiar iniciantes. O mais importante é a vontade de se entregar e seguir minhas instruções.' }
    ]
  },
  {
    id: 10,
    name: 'Mariana',
    age: 21,
    bio: 'Doce e carinhosa, mas por baixo da aparência de anjo existe uma garota que adora ser travessa. Me trate como sua "baby girl", me dê atenção e eu te mostro meu lado mais selvagem e arranhador.',
    interests: ['Age Play (ddlg)', 'Ser cuidada', 'Arranhões nas costas', 'Carinho e sexo'],
    photos: ['https://i.imgpost.net/2025/08/14/CSGab.png'],
    distance: 2.5,
    isOnline: true,
    isHot: true,
    reviews: [
        { text: 'Mariana é um doce de pessoa, mas tem um fogo que surpreende. Adorei.', author: 'Igor L.' },
        { text: 'A combinação perfeita de fofura e safadeza. Ela sabe como agradar.', author: 'Caio F.' }
    ],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Tarde', 'Quarta': 'Tarde/Noite', 'Quinta': 'Tarde/Noite', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde' },
    specialties: ['Age Play (ddlg)', 'Noite de Carinho', 'Filme e "Pipoca"', 'Banho de Espuma a Dois', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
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
    bio: 'Meu corpo é minha tela favorita e eu quero que você seja o pincel. Gosto de transformar o prazer em uma obra-prima. Vamos criar algo belo e sujo juntos, com tintas, penas e o que mais a imaginação permitir.',
    interests: ['Pintura corporal', 'Fotografia sensual', 'Exploração de sentidos', 'Arte e sexo'],
    photos: ['https://i.imgpost.net/2025/08/14/CSl6i.png'],
    distance: 9,
    isOnline: false,
    isHot: false,
    reviews: [{ text: "Criativa e intensa, a noite com a Carolina foi uma obra de arte.", author: "Sérgio W." }],
    availability: { 'Segunda': 'Tarde/Noite', 'Terça': 'Noite', 'Quarta': 'Tarde', 'Quinta': 'Noite', 'Sexta': 'Tarde/Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde' },
    specialties: ['Pintura Corporal', 'Sessão de Fotos Sensuais', 'Performance Artística', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Criatividade', 'Corpos como tela', 'Mentes abertas', 'Explorar sentidos'],
    dislikes: ['Falta de imaginação', 'Conversa superficial', 'Regras rígidas'],
    faq: [{ question: "Preciso entender de arte?", answer: "De forma alguma! A única coisa que você precisa é ter a mente aberta para experimentar e se divertir." }]
  },
  {
    id: 12,
    name: 'Isabela',
    age: 28,
    bio: 'Apaixonada por palavras, tanto as ditas quanto as gemidas. Uma boa conversa suja me excita tanto quanto um toque bem dado. Conte-me seus segredos mais obscuros e eu te conto os meus no pé do ouvido.',
    interests: ['Dirty talk', 'Poesia Erótica', 'Sussurros', 'Intimidade verbal'],
    photos: ['https://i.imgpost.net/2025/08/14/CSlBL.png'],
    distance: 12,
    isOnline: true,
    isHot: false,
    reviews: [{ text: "A Isabela tem o dom das palavras. Ela sabe exatamente o que dizer para levar a noite a outro nível.", author: "Roberto M." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde' },
    specialties: ['Dirty Talk', 'Leitura Erótica', 'Role-play por texto', 'Conversas profundas', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Vozes graves', 'Segredos sussurrados', 'Intimidade', 'Imaginação fértil'],
    dislikes: ['Monossílabos', 'Erros de português', 'Gente que não sabe ouvir'],
    faq: [{ question: "Você se sente confortável com qualquer tipo de conversa?", answer: "Sou bem aberta a explorar fantasias e desejos através das palavras. O importante é que haja respeito e consentimento mútuo." }]
  },
  {
    id: 13,
    name: 'Gabriela',
    age: 25,
    bio: 'Minhas receitas secretas não são para o jantar, são para te deixar de joelhos. Desafie-me a usar ingredientes inusitados em lugares mais inusitados ainda. Se você acha que pimenta arde, é porque nunca provou do meu veneno.',
    interests: ['Food play', 'Culinária sensual', 'Sedução', 'Sabores e corpos'],
    photos: ['https://i.imgpost.net/2025/08/14/CSlKS.png'],
    distance: 4.5,
    isOnline: false,
    isHot: true,
    reviews: [{ text: "O melhor jantar da minha vida, e a sobremesa foi ainda melhor. Gabriela é incrível.", author: "Alexandre F." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Noite' },
    specialties: ['Jantar Íntimo', 'Food Play', 'Aula de Culinária Sensual', 'Harmonização de Vinhos', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Sabores exóticos', 'Comer sem pressa', 'Lamber os dedos', 'Elogios'],
    dislikes: ['Gente que não come de tudo', 'Pressa para terminar o jantar', 'Celular na mesa'],
    faq: [{ question: "Preciso saber cozinhar?", answer: "Não! Adoro cozinhar para meus convidados. Se quiser participar, será um prazer, mas você também pode só relaxar e aproveitar." }]
  },
  {
    id: 14,
    name: 'Letícia',
    age: 26,
    bio: 'Sou a energia em pessoa. A noite começa no esquenta, passa pela balada e termina só quando nossos corpos não aguentarem mais. Se você tiver fôlego, o after é na minha cama, sem hora pra acabar.',
    interests: ['Balada', 'After party', 'Sexo sem parar', 'Espontaneidade'],
    photos: ['https://i.imgpost.net/2025/08/14/CSNkf.png'],
    distance: 5,
    isOnline: true,
    isHot: true,
    reviews: [{ text: "Se você quer agito, a Letícia é a pessoa certa. Que noite!", author: "Renato P." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Tarde' },
    specialties: ['Acompanhante para Baladas', 'Esquenta Divertido', 'Road Trip de Fim de Semana', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Música eletrônica', 'Festivais', 'Nascer do sol', 'Não ter hora pra acabar'],
    dislikes: ['Ficar parado', 'Música ruim', 'Gente que bebe demais e não se garante', 'Ir embora cedo'],
    faq: [{ question: "Qual seu tipo de balada preferida?", answer: "Gosto de tudo, mas meu forte é música eletrônica! Mas topo desde um barzinho com rock ao vivo até um festival de hip-hop. O importante é a diversão." }]
  },
  {
    id: 15,
    name: 'Nicole',
    age: 23,
    bio: 'Apaixonada por corpos que contam histórias. Deixe-me traçar novas linhas no seu, com as unhas ou com a boca. A dor e o prazer andam juntos na minha arte. Sua pele será minha tela.',
    interests: ['Tatuagens e piercings', 'Marcas (leves)', 'Intensidade', 'Adoração corporal'],
    photos: ['https://i.imgpost.net/2025/08/14/CSNOm.png'],
    distance: 8,
    isOnline: false,
    isHot: true,
    reviews: [{ text: "A Nicole é uma artista, em todos os sentidos. Uma mulher fascinante.", author: "Diego S." }],
    availability: { 'Segunda': 'Tarde/Noite', 'Terça': 'Tarde/Noite', 'Quarta': 'Tarde', 'Quinta': 'Tarde/Noite', 'Sexta': 'Tarde/Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde' },
    specialties: ['Visita a Estúdios de Tatuagem', 'Desenho a Quatro Mãos', 'Adoração corporal', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Pessoas tatuadas', 'Histórias por trás das tatuagens', 'Arranhões', 'Café forte'],
    dislikes: ['Preconceito com tatuagem', 'Falta de criatividade', 'Conversa fiada'],
    faq: [{ question: "Você pode me tatuar?", answer: "Minha profissão e meus encontros são coisas separadas. Durante nosso tempo juntos, o foco é a nossa conexão, mas adoraria ver suas tattoos e ouvir sobre elas!" }]
  },
  {
    id: 16,
    name: 'Valentina',
    age: 29,
    bio: 'Especialista em criar momentos deliciosos. Uma boa conversa e um bom vinho são os melhores afrodisíacos. O resto, a gente descobre na cama, onde o prato principal é você.',
    interests: ['Sedução', 'Vinho', 'Conversas picantes', 'Sexo lento'],
    photos: ['https://i.imgpost.net/2025/08/14/CSNzX.png'],
    distance: 1.5,
    isOnline: true,
    isHot: false,
    reviews: [{ text: "Valentina é uma deusa na cama. Experiência de alto nível.", author: "Marcelo A." }],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Tarde', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Tarde' },
    specialties: ['Jantar Exclusivo', 'Degustação Guiada', 'Sedução com vinho', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Vinhos encorpados', 'Beijos lentos', 'Inteligência', 'Apreciar o momento'],
    dislikes: ['Gente apressada', 'Falta de paladar', 'Desperdício de comida'],
    faq: [{ question: "Você tem alguma restrição alimentar?", answer: "Sou bem flexível na cozinha! Se você tiver alguma restrição ou preferência, é só me avisar com antecedência que preparo algo especial." }]
  },
  {
    id: 17,
    name: 'Eduarda',
    age: 22,
    bio: 'Apaixonada por fetiches e jogos de poder. Se você souber apreciar os detalhes e me dominar com firmeza, vai descobrir meu lado mais submisso e obediente.',
    interests: ['Submissão', 'Fetiches', 'Dominação (Masculina)', 'Sapatos de salto'],
    photos: ['https://i.imgpost.net/2025/08/14/CSNAB.png'],
    distance: 6,
    isOnline: true,
    isHot: false,
    reviews: [{ text: "Eduarda é uma surpresa. Doce, elegante e com um lado B que enlouquece qualquer um.", author: "Otávio R." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Dia todo', 'Domingo': 'Dia todo' },
    specialties: ['Foot Fetish', 'Adoração de Sapatos', 'Figurinos Especiais', 'Sessão de Submissão', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Homens dominadores', 'Sapatos de salto alto', 'Ser mimada', 'Seguir ordens'],
    dislikes: ['Indecisão', 'Desleixo com a aparência', 'Ser ignorada'],
    faq: [{ question: "O que você espera de um parceiro dominante?", answer: "Espero um homem que seja confiante, saiba o que quer e que goste de estar no controle, mas sempre com respeito e carinho." }]
  },
  {
    id: 18,
    name: 'Clara',
    age: 27,
    bio: 'A dança liberta meu corpo e minha mente. Procuro um parceiro que saiba conduzir e se deixar levar. A noite pode começar com salsa e terminar com nossos corpos suados em sintonia na cama.',
    interests: ['Dança sensual', 'Corpo a corpo', 'Ritmos latinos', 'Suor e paixão'],
    photos: ['https://i.imgpost.net/2025/08/14/CSWIz.png'],
    distance: 3.5,
    isOnline: false,
    isHot: false,
    reviews: [{ text: "Dançar com a Clara é como flutuar. Ela tem um gingado que seduz.", author: "Rodrigo B." }],
    availability: { 'Segunda': 'Tarde/Noite', 'Terça': 'Tarde/Noite', 'Quarta': 'Tarde', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Noite' },
    specialties: ['Aula de Dança Privada', 'Noite de Salsa & Bachata', 'Dança Sensual', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Condução firme', 'Ritmos latinos', 'Contato visual', 'Suor e paixão'],
    dislikes: ['Pisar no pé', 'Falta de ritmo', 'Vergonha de dançar'],
    faq: [{ question: "Preciso saber dançar?", answer: "Não precisa ser um profissional! O mais importante é a vontade de se divertir e se conectar. Eu posso te ensinar alguns passos." }]
  },
  {
    id: 19,
    name: 'Heloísa',
    age: 24,
    bio: 'Acredito que a intimidade é uma arte. Deixe-me capturar seu melhor ângulo, primeiro com a câmera, depois com meu corpo. Quero registrar cada expressão de prazer no seu rosto.',
    interests: ['Fotografia sensual', 'Nudez artística', 'Exploração do corpo', 'Intimidade'],
    photos: ['https://i.imgpost.net/2025/08/14/CSWXq.png'],
    distance: 11,
    isOnline: true,
    isHot: false,
    reviews: [{ text: "Uma mulher com um olhar único sobre o corpo. O encontro com a Heloísa foi inspirador.", author: "Paulo N." }],
    availability: { 'Segunda': 'Tarde/Noite', 'Terça': 'Tarde', 'Quarta': 'Tarde', 'Quinta': 'Tarde', 'Sexta': 'Tarde', 'Sábado': 'Tarde', 'Domingo': 'Tarde' },
    specialties: ['Ensaio Fotográfico Sensual', 'Nudez Artística', 'Exploração Corporal', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Luz natural', 'Corpos reais', 'Olhares sinceros', 'Vulnerabilidade'],
    dislikes: ['Poses forçadas', 'Falta de sensibilidade', 'Lugares comuns'],
    faq: [{ question: "As fotos do nosso encontro serão divulgadas?", answer: "De jeito nenhum! As fotos que tiramos juntos são um registro nosso, um segredo. A discrição é total." }]
  },
  {
    id: 20,
    name: 'Manuela',
    age: 31,
    bio: 'Decidida e sei o que quero. Gosto de homens que me desafiem e se rendam aos meus desejos à noite. No nosso jogo, o prêmio é o prazer e eu sempre venço.',
    interests: ['Jogos de poder', 'Dominação', 'Inteligência', 'Prazer e negócios'],
    photos: ['https://i.imgpost.net/2025/08/14/CSWNh.png'],
    distance: 9,
    isOnline: false,
    isHot: false,
    reviews: [{ text: "Manuela é uma mulher poderosa. O encontro foi uma mistura de admiração e desejo. Impressionante.", author: "Ricardo J." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Tarde' },
    specialties: ['Jantar de Negócios', 'Aconselhamento Estratégico', 'Sessão de Dominação Financeira', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Ambição', 'Poder', 'Whisky', 'Conversas sobre o mercado'],
    dislikes: ['Incompetência', 'Vitimismo', 'Pessoas acomodadas'],
    faq: [{ question: "O que é Dominação Financeira?", answer: "É um fetiche onde o prazer está no poder e controle sobre os recursos financeiros. É mais uma dinâmica psicológica do que transacional. Podemos conversar sobre limites e como isso funciona se tiver interesse." }]
  },
  {
    id: 21,
    name: 'Laura',
    age: 25,
    bio: 'Acredito que a conexão mais profunda começa com a sintonia entre corpo e mente. Vamos encontrar nosso equilíbrio juntos através de toques, respiração e prazer. Uma experiência tântrica e inesquecível.',
    interests: ['Tantra', 'Massagem sensual', 'Conexão corporal', 'Toques suaves'],
    photos: ['https://i.imgpost.net/2025/08/14/CSnJc.png'],
    distance: 7,
    isOnline: false,
    isHot: false,
    reviews: [{ text: "A Laura tem uma paz que contagia e uma energia que surpreende. Uma experiência renovadora.", author: "Fábio P." }],
    availability: { 'Segunda': 'Manhã', 'Terça': 'Manhã/Tarde', 'Quarta': 'Manhã', 'Quinta': 'Tarde', 'Sexta': 'Noite', 'Sábado': 'Tarde', 'Domingo': 'Tarde/Noite' },
    specialties: ['Yoga a dois', 'Massagem Tântrica', 'Meditação Guiada', 'Conexão Espiritual', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Silêncio', 'Natureza', 'Toques suaves', 'Pessoas conscientes'],
    dislikes: ['Barulho excessivo', 'Estresse', 'Superficialidade', 'Energia negativa'],
    faq: [{ question: "O que é massagem tântrica?", answer: "É uma massagem terapêutica que utiliza toques suaves por todo o corpo para despertar a energia vital e a sensibilidade, promovendo um estado de relaxamento profundo e conexão." }]
  },
  {
    id: 22,
    name: 'Rafaela',
    age: 23,
    bio: 'Fascinada pela mente e pelo corpo. Adoro conversas que me fazem pensar e toques que me fazem sentir. O que se passa na sua cabeça? Me conte suas fantasias mais secretas e talvez eu as realize.',
    interests: ['Conversas profundas', 'Fantasias secretas', 'Intimidade', 'Conexão mental e física'],
    photos: ['https://i.imgpost.net/2025/08/14/CSnVP.png'],
    distance: 4,
    isOnline: true,
    isHot: false,
    reviews: [{ text: "Rafaela é incrivelmente inteligente e perspicaz. A conversa fluiu de um jeito que nunca imaginei.", author: "Tiago M." }],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Noite', 'Quarta': 'Tarde', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde' },
    specialties: ['Sessão de Escuta', 'Café Filosófico', 'Análise de Sonhos', 'Jogos Mentais', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Inteligência', 'Vulnerabilidade', 'Humor sarcástico', 'Mentes complexas'],
    dislikes: ['Ignorância', 'Conversa fiada', 'Gente que não se questiona', 'Dogmas'],
    faq: [{ question: "Você vai me analisar?", answer: "Haha, não sou sua terapeuta! Mas adoro entender o que motiva as pessoas. A troca é o mais importante, quero saber tanto de você quanto você de mim." }]
  },
  {
    id: 23,
    name: 'Vitória',
    age: 26,
    bio: 'A vida é uma festa e eu sou a anfitriã. Adoro música alta, drinks coloridos e gente animada. Se você for o rei da pista, a noite é nossa, e o after é garantido.',
    interests: ['Festas e baladas', 'After party', 'Dançar até o amanhecer', 'Beijos na pista'],
    photos: ['https://i.imgpost.net/2025/08/14/CSqL3.png'],
    distance: 1.5,
    isOnline: true,
    isHot: false,
    reviews: [{ text: "A energia da Vitória é surreal. Fomos para la balada e foi a melhor noite que tive em anos. Ela é o centro das atenções!", author: "Danilo S." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Noite' },
    specialties: ['Companhia para Festivais', 'Rainha do Camarote', 'Esquenta VIP', 'After Party', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Gente animada', 'DJs internacionais', 'Ver o sol nascer', 'Não ter hora pra acabar'],
    dislikes: ['Ficar parado', 'Música ruim', 'Gente que bebe demais e não se garante', 'Ir embora cedo'],
    faq: [{ question: "Você só vai para festas de música eletrônica?", answer: "É o meu forte, mas sou bem eclética! Se a energia for boa, topo desde um barzinho com rock ao vivo até uma festa de hip-hop. O importante é a diversão." }]
  },
  {
    id: 24,
    name: 'Alice',
    age: 24,
    bio: 'Sou a garota que seus pais te avisaram para não se aproximar. Tatuada, de atitude e com um gosto por tudo que é intenso. Tem coragem de enfrentar minha cama?',
    interests: ['Atitude', 'Intensidade', 'Sexo sem frescura', 'Pegada forte'],
    photos: ['https://i.imgpost.net/2025/08/14/CSqwg.png'],
    distance: 8,
    isOnline: false,
    isHot: false,
    reviews: [{ text: "Alice é 100% atitude. Se você gosta de mulher com personalidade forte, é ela. Intensa e verdadeira.", author: "Jonas K." }],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Noite', 'Quarta': 'Tarde', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Dia todo', 'Domingo': 'Dia todo' },
    specialties: ['Passeio de Moto', 'Bar de Rock', 'Noites Intensas', 'Verdade ou Desafio', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Jaquetas de couro', 'Cerveja escura', 'Personalidade forte', 'Não ter medo de nada'],
    dislikes: ['Gente "certinha"', 'Falsidade', 'Frescura', 'Música pop'],
    faq: [{ question: "Você tem moto?", answer: "Tenho. Se você tiver habilitação e coragem, podemos dar uma volta. A sensação de liberdade é incrível e um ótimo começo para a nossa noite." }]
  },
  {
    id: 25,
    name: 'Olívia',
    age: 29,
    bio: 'Especialista em encontrar o vinho perfeito para cada ocasião. E para cada beijo. Qual sabor vamos descobrir juntos hoje? A noite promete ser longa e saborosa.',
    interests: ['Vinhos', 'Beijos longos', 'Conversas ao pé do ouvido', 'Sedução'],
    photos: ['https://i.imgpost.net/2025/08/14/CSqrZ.png'],
    distance: 5,
    isOnline: true,
    isHot: false,
    reviews: [{ text: "Uma noite com a Olívia é uma aula de sabores e sensações. Elegante e muito envolvente.", author: "Arthur B." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde' },
    specialties: ['Degustação de Vinhos', 'Harmonização com Queijos', 'Jantar Sofisticado', 'Sedução', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Vinhos franceses', 'Lugares aconchegantes', 'Beijos lentos', 'Cavalheirismo'],
    dislikes: ['Gente que não sabe apreciar um bom vinho', 'Barulho', 'Pressa', 'Conversas vazias'],
    faq: [{ question: "Preciso entender de vinhos?", answer: "De forma alguma! Será um prazer te guiar nesse mundo. O mais importante é estar aberto a novas experiências e sabores." }]
  },
  {
    id: 26,
    name: 'Bianca',
    age: 22,
    bio: 'Uma alma praiana com um fogo que o mar não apaga. Adoro a sensação de areia e pele suada. Vamos ver o nascer do sol juntos, depois de uma noite inteira de prazer.',
    interests: ['Beijos molhados', 'Sexo na praia', 'Luau e viola', 'Corpos suados'],
    photos: ['https://i.imgpost.net/2025/08/14/CSqbN.png'],
    distance: 12,
    isOnline: false,
    isHot: false,
    reviews: [{ text: "A Bianca tem a energia do verão. Leve, divertida e com um calor que contagia. Foi um dia perfeito.", author: "Miguel N." }],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Tarde', 'Quarta': 'Manhã/Tarde', 'Quinta': 'Manhã/Tarde', 'Sexta': 'Dia todo', 'Sábado': 'Dia todo', 'Domingo': 'Dia todo' },
    specialties: ['Dia na Praia', 'Luau com Violão', 'Passeio de Barco', 'Beijos Molhados', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Pés descalços', 'Sol', 'Sal no corpo', 'Gente de bem com a vida'],
    dislikes: ['Tempo nublado', 'Mau humor', 'Gente complicada', 'Sapatos fechados'],
    faq: [{ question: "Você realmente surfa?", answer: "Arranho um pouco! O mais importante é o amor pelo mar. Se você surfa, ótimo. Se não, podemos curtir a praia, tomar uma água de coco e deixar o mar levar nossas preocupações." }]
  },
  {
    id: 27,
    name: 'Yasmin',
    age: 25,
    bio: 'Provocação é minha arte. Adoro um jogo de palavras que termina com o corpo. Se você for rápido no raciocínio e mais rápido ainda na pegada, nossa noite será um xeque-mate inesquecível.',
    interests: ['Provocação', 'Sarcasmo', 'Jogos de sedução', 'Dominação mental'],
    photos: ['https://i.imgpost.net/2025/08/16/Cfhgu.png'],
    distance: 3,
    isOnline: true,
    isHot: true,
    reviews: [{ text: "Inteligente e afiada. A Yasmin é fascinante. A conversa é tão boa quanto o resto.", author: "Roberto F." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Tarde' },
    specialties: ['Jantar com Debate', 'Aconselhamento Estratégico (não profissional)', 'Role-play de Tribunal', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Homens inteligentes', 'Argumentos bem construídos', 'Vencer um debate', 'Whisky'],
    dislikes: ['Ignorância', 'Gente que fala sem pensar', 'Falta de lógica', 'Voz mansa demais'],
    faq: [{ question: "Vamos mesmo discutir sobre leis?", answer: "Haha, só se você quiser! Adoro um bom papo sobre qualquer assunto. O importante é a troca de ideias e a profundidade da conversa." }]
  },
  {
    id: 28,
    name: 'Melissa',
    age: 23,
    bio: 'Adoro interpretar papéis, criar cenas e viver fantasias. Qual personagem você quer que eu seja hoje? A mocinha indefesa que precisa ser salva, ou a vilã perigosa que vai te capturar?',
    interests: ['Fantasias', 'Role-play erótico', 'Figurinos', 'Criatividade na cama'],
    photos: ['https://i.imgpost.net/2025/08/16/Cfhdv.png'],
    distance: 7,
    isOnline: false,
    isHot: false,
    reviews: [{ text: "A Melissa é uma atriz nata. A capacidade dela de entrar no personagem é impressionante e excitante.", author: "André S." }],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Tarde/Noite', 'Quarta': 'Tarde', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Dia todo', 'Domingo': 'Dia todo' },
    specialties: ['Role-play Cênico', 'Noite de Cinema Temática', 'Criação de Personagens', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Roteiros criativos', 'Improvisação', 'Homens que entram na brincadeira', 'Filmes clássicos'],
    dislikes: ['Falta de imaginação', 'Vergonha', 'Levar a vida a sério demais', 'Críticas não construtivas'],
    faq: [{ question: "Preciso saber atuar?", answer: "De forma alguma! Eu conduzo a cena. Você só precisa se permitir entrar na fantasia e se divertir com o personagem. A entrega é a parte mais importante." }]
  },
  {
    id: 29,
    name: 'Juliana',
    age: 29,
    bio: 'Acredito que o corpo é nosso templo. Gosto de suor, de esforço e de ultrapassar limites. Vamos treinar juntos e depois... um treino mais íntimo onde eu testo sua resistência de outras formas.',
    interests: ['Corpos atléticos', 'Suor', 'Resistência', 'Sexo intenso'],
    photos: ['https://i.imgpost.net/2025/08/16/Cfh8d.png'],
    distance: 2,
    isOnline: true,
    isHot: true,
    reviews: [{ text: "A Juliana me deixou sem fôlego, na academia e fora dela. Que mulher!", author: "Marcos T." }],
    availability: { 'Segunda': 'Manhã/Noite', 'Terça': 'Manhã', 'Quarta': 'Manhã/Noite', 'Quinta': 'Manhã', 'Sexta': 'Dia todo', 'Sábado': 'Dia todo', 'Domingo': 'Tarde' },
    specialties: ['Treino Personalizado a Dois', 'Massagem Esportiva', 'Dieta Afrodisíaca', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Homens que treinam pesado', 'Disciplina', 'Músculos', 'Suor'],
    dislikes: ['Preguiça', 'Desculpas para não treinar', 'Fast food', 'Gente fraca'],
    faq: [{ question: "Você vai me julgar se eu não for tão forte?", answer: "Claro que não! O que me atrai é o esforço e a vontade de se superar, não a quantidade de peso que você levanta. A atitude é o mais importante." }]
  },
  {
    id: 30,
    name: 'Diana',
    age: 27,
    bio: 'Adoro uma boa trilha, uma cachoeira gelada e uma noite sob as estrelas. Se você não tem medo de se sujar, vamos explorar a natureza e nossos instintos mais selvagens juntos.',
    interests: ['Aventura', 'Natureza', 'Sexo ao ar livre', 'Instintos selvagens'],
    photos: ['https://i.imgpost.net/2025/08/16/Cf0cT.png'],
    distance: 15,
    isOnline: false,
    isHot: false,
    reviews: [{ text: "Uma experiência totalmente diferente e incrível. A Diana é a parceira de aventura perfeita.", author: "Caio R." }],
    availability: { 'Segunda': 'Indisponível', 'Terça': 'Indisponível', 'Quarta': 'Indisponível', 'Quinta': 'Indisponível', 'Sexta': 'Dia todo', 'Sábado': 'Dia todo', 'Domingo': 'Dia todo' },
    specialties: ['Trilha com Piquenique', 'Acampamento Selvagem', 'Banho de Cachoeira', 'Observação de Estrelas', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Mochileiros', 'Gente simples', 'Fogueira', 'Histórias de viagem'],
    dislikes: ['Frescura', 'Medo de insetos', 'Reclamação', 'Luxo excessivo'],
    faq: [{ question: "É seguro acampar?", answer: "Sim! Eu conheço locais seguros e tenho todo o equipamento necessário. A segurança vem sempre em primeiro lugar, para que a gente possa relaxar e curtir a natureza." }]
  },
  {
    id: 31,
    name: 'Ana',
    age: 26,
    bio: 'O som de um violão, uma voz suave e a luz de velas criam o ambiente perfeito para a sedução. Qual música você quer que eu toque enquanto tiro sua roupa lentamente?',
    interests: ['Sedução', 'Música ambiente', 'Noites tranquilas', 'Sexo lento e carinhoso'],
    photos: ['https://i.imgpost.net/2025/08/16/Cf0uR.png'],
    distance: 5,
    isOnline: true,
    isHot: false,
    reviews: [{ text: "A Ana tem uma sensibilidade incrível. A noite foi poética, musical e muito especial.", author: "Bruno L." }],
    availability: { 'Segunda': 'Tarde', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Noite', 'Domingo': 'Noite' },
    specialties: ['Sarau Particular', 'Composição a Dois', 'Jantar à Luz de Velas', 'Serenata', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Sensibilidade', 'Homens que apreciam arte', 'Voz e violão', 'Poesia'],
    dislikes: ['Barulho', 'Gente sem profundidade', 'Música ruim', 'Pressa'],
    faq: [{ question: "Você toca qualquer música?", answer: "Eu tenho meu repertório, focado em MPB e pop/rock acústico, mas adoro aprender músicas novas. Se você tiver uma música especial, me fale com antecedência que eu posso prepará-la." }]
  },
  {
    id: 32,
    name: 'Renata',
    age: 30,
    bio: 'Fascinada pelo lado sombra da mente humana. Comigo, você não precisa ter máscaras. Conte-me seus desejos mais inconfessáveis, e talvez eu os realize da forma mais pecaminosa possível.',
    interests: ['Desejos secretos', 'Conversas íntimas', 'Fetiches', 'Psicologia e sexo'],
    photos: ['https://i.imgpost.net/2025/08/16/Cf0qD.png'],
    distance: 4,
    isOnline: false,
    isHot: true,
    reviews: [{ text: "Conversar com a Renata é uma terapia e uma tentação. Uma mulher extremamente inteligente e envolvente.", author: "Felipe M." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Tarde/Noite', 'Domingo': 'Tarde' },
    specialties: ['Sessão de Confissões', 'Terapia de Casal (Role-play)', 'Análise de Fetiches', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Vulnerabilidade', 'Inteligência emocional', 'Segredos', 'Mentes complexas'],
    dislikes: ['Superficialidade', 'Máscaras sociais', 'Gente que se leva a sério demais', 'Tabus'],
    faq: [{ question: "É uma consulta de verdade?", answer: "Não, é uma experiência de troca e intimidade. Eu uso meu conhecimento para criar um espaço seguro onde você pode ser você mesmo, sem julgamentos, e onde podemos explorar fantasias juntos." }]
  },
  {
    id: 33,
    name: 'Tatiana',
    age: 28,
    bio: 'Meu jogo favorito não tem joystick. As regras são simples: você tenta me vencer, falha, e aceita a punição que eu escolher para você na minha cama. Está pronto para jogar?',
    interests: ['Competição', 'Dominação', 'Punições criativas', 'Jogos eróticos'],
    photos: ['https://i.imgpost.net/2025/08/16/CfA4I.png'],
    distance: 9,
    isOnline: true,
    isHot: true,
    reviews: [{ text: "Perdi em todos os jogos e adorei cada segundo da 'punição'. A Tatiana é demais!", author: "Vinicius G." }],
    availability: { 'Segunda': 'Noite', 'Terça': 'Noite', 'Quarta': 'Noite', 'Quinta': 'Noite', 'Sexta': 'Noite', 'Sábado': 'Dia todo', 'Domingo': 'Dia todo' },
    specialties: ['Noite de Jogos Competitivos', 'Punições Criativas', 'Acompanhante para Eventos de E-sports', 'Bares', 'Baladas', 'Festas', 'Acompanhante de Luxo', 'Motel', 'Casa'],
    likes: ['Competitividade', 'Perdedores graciosos', 'Cerveja e pizza', 'Virar a noite jogando'],
    dislikes: ['Gente que não sabe perder', 'Trapaça', 'Jogos fáceis', 'Interrupções'],
    faq: [{ question: "E se eu ganhar?", answer: "Haha, boa sorte tentando! Se acontecer, você ganha o direito de escolher minha punição. Mas esteja avisado: eu não pego leve." }]
  }
];

    
