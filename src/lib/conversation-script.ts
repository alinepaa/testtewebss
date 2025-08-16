
export interface ConversationStep {
    text: string;
    options?: {
        text: string;
        nextStep: keyof typeof conversationScript;
    }[];
}

export const conversationScript: Record<string, ConversationStep> = {
    start: {
        text: "Oii, tudo bem? Vi que você agendou nosso encontro, que demais! 😍\nEstou bem ansiosa. Já deixei o dia e horário que você escolheu reservadinhos na minha agenda.",
        options: [
            { text: "Perfeito! Mal posso esperar.", nextStep: 'confirm_details' },
            { text: "Na verdade, preciso reagendar.", nextStep: 'reschedule' }
        ]
    },
    confirm_details: {
        text: "Eu também! ✨\nE sobre o local, o que você tem em mente? Eu sou bem tranquila, topo o que for melhor pra você.",
        options: [
            { text: "Um barzinho legal", nextStep: 'location_choice' },
            { text: "Na sua casa", nextStep: 'location_choice' },
            { text: "Na minha casa", nextStep: 'location_choice' },
            { text: "Um motel 🤫", nextStep: 'location_choice' },
        ]
    },
    location_choice: {
        text: "Ótima escolha! 😉\nTudo certo então. No dia do nosso encontro te mando uma mensagem por aqui com os últimos detalhes. Mal posso esperar!",
        options: []
    },
    reschedule: {
        text: "Ah, que pena. Sem problemas, acontece. Se precisar alterar, peço que entre em contato com o suporte para eles te ajudarem com o reagendamento, ok?",
        options: [
            { text: "Ok, obrigado por avisar!", nextStep: 'reschedule_later' },
        ]
    },
    reschedule_later: {
        text: "Imagina! Fico no aguardo. 😊",
        options: []
    }
};
