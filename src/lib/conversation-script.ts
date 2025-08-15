
export interface ConversationStep {
    text: string;
    options?: {
        text: string;
        nextStep: keyof typeof conversationScript;
    }[];
}

export const conversationScript: Record<string, ConversationStep> = {
    start: {
        text: "Oii, tudo bem? Que bom que agendou nosso encontro! 😍\nEstou bem ansiosa.",
        options: [
            { text: "Tudo ótimo! Eu também estou ansioso.", nextStep: 'ansioso' },
            { text: "Oi! Onde vamos nos encontrar?", nextStep: 'onde_encontrar' }
        ]
    },
    ansioso: {
        text: "Que bom! Tenho certeza que vamos nos divertir muito. \nO que você mais gosta de fazer em um primeiro encontro?",
        options: [
            { text: "Gosto de uma boa conversa com um vinho.", nextStep: 'vinho' },
            { text: "Algo mais ousado e direto ao ponto.", nextStep: 'ousado' },
            { text: "O que você sugerir, eu topo!", nextStep: 'sugestao' },
        ]
    },
    onde_encontrar: {
        text: "Podemos decidir juntos! Prefere um lugar mais reservado ou um barzinho movimentado?",
        options: [
            { text: "Reservado, com certeza.", nextStep: 'lugar_reservado' },
            { text: "Um barzinho parece ótimo.", nextStep: 'lugar_barzinho' },
        ]
    },
    vinho: {
        text: "Adoro! Uma taça de vinho, boa música e uma conversa picante... é a combinação perfeita. 😉\nJá estou imaginando a cena.",
        options: [
            { text: "Também estou imaginando...", nextStep: 'final_feliz' },
            { text: "Qual seu vinho preferido?", nextStep: 'tipo_vinho' },
        ]
    },
    ousado: {
        text: "Humm, gostei de ver! 🔥\nDireto ao ponto, sem rodeios. É assim que eu gosto. O que você tem em mente?",
        options: [
            { text: "Te mostrar do que sou capaz.", nextStep: 'final_feliz' },
            { text: "Te fazer esquecer do mundo lá fora.", nextStep: 'final_feliz' },
        ]
    },
    sugestao: {
        text: "Gosto de homens com atitude! Que tal um drink em um lugar com pouca luz e depois... deixamos a noite nos levar?",
        options: [
            { text: "Parece um plano perfeito!", nextStep: 'final_feliz' },
            { text: "Estou dentro!", nextStep: 'final_feliz' },
        ]
    },
    lugar_reservado: {
        text: "Ótimo! Assim teremos mais privacidade para... conversar. 😉\nConheço um lugar perfeito.",
        options: [
            { text: "Mal posso esperar!", nextStep: 'final_feliz' },
        ]
    },
    lugar_barzinho: {
        text: "Legal! Adoro a energia de um lugar movimentado. Podemos começar com uns drinks e ver no que dá.",
        options: [
            { text: "Fechado!", nextStep: 'final_feliz' },
        ]
    },
    tipo_vinho: {
        text: "Um bom Malbec sempre cai bem. E você? O que me sugere?",
        options: [
             { text: "O que você quiser, eu bebo.", nextStep: 'final_feliz' },
        ]
    },
    final_feliz: {
        text: "Perfeito. No dia do nosso encontro, te mando o endereço certinho. Até lá, tente não pensar muito em mim... se conseguir. 😏",
        options: []
    }
};
