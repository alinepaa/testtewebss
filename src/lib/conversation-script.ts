
export interface ConversationStep {
    text: string;
    options?: {
        text: string;
        nextStep: keyof typeof conversationScript;
    }[];
}

export const conversationScript: Record<string, ConversationStep> = {
    start: {
        text: "Oii, tudo bem? Que bom que agendou nosso encontro! 😍\nEstou bem ansiosa. Só pra confirmar, o dia que marcamos está mantido?",
        options: [
            { text: "Sim, está confirmado!", nextStep: 'confirm_date' },
            { text: "Preciso reagendar.", nextStep: 'reschedule' }
        ]
    },
    confirm_date: {
        text: "Perfeito! ✨\nE sobre o horário, qual prefere?",
        options: [
            { text: "19:00h", nextStep: 'confirm_time' },
            { text: "20:00h", nextStep: 'confirm_time' },
            { text: "21:00h", nextStep: 'confirm_time' },
            { text: "Outro horário", nextStep: 'other_time' },
        ]
    },
    confirm_time: {
        text: "Combinado! E o local, o que você tem em mente? Eu sou bem tranquila, topo o que for melhor pra você.",
        options: [
            { text: "Um barzinho legal", nextStep: 'location_choice' },
            { text: "Na sua casa", nextStep: 'location_choice' },
            { text: "Na minha casa", nextStep: 'location_choice' },
            { text: "Um motel 🤫", nextStep: 'location_choice' },
        ]
    },
    location_choice: {
        text: "Ótima escolha! 😉\nTudo certo então. No dia te mando o endereço e os últimos detalhes por aqui. Mal posso esperar!",
        options: []
    },
    reschedule: {
        text: "Ah, que pena. Sem problemas, acontece. Quando seria uma boa data pra você?",
        options: [
            { text: "Podemos ver isso depois?", nextStep: 'reschedule_later' },
        ]
    },
    reschedule_later: {
        text: "Claro, me avise quando tiver uma ideia. Fico no aguardo.",
        options: []
    },
    other_time: {
        text: "Sem problemas. Me diz qual horário fica bom pra você que eu vejo minha agenda aqui.",
        options: [
             { text: "Pode ser às 22h?", nextStep: 'confirm_time' },
             { text: "Que tal às 20:30h?", nextStep: 'confirm_time' },
        ]
    },
};
