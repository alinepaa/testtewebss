

import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { pricingOptions } from './data';
import { locationOptions, intentionOptions, fantasyOptions } from '@/app/app/profile/[id]/page';

export interface ConversationStep {
    text: string;
    options?: {
        text: string;
        nextStep: string;
    }[];
}

interface AppointmentDetails {
    date: string; // ISO string e.g. "2024-09-21T19:00"
    pricingId: string;
    location: string;
    intention: string;
    fantasies?: string;
}

// This function generates the conversation script dynamically based on the appointment details.
export const getConversationScript = (appointment: AppointmentDetails): Record<string, ConversationStep> => {
    // Helper function to format details
    const formatDate = () => {
        try {
            const dateObj = parseISO(appointment.date);
            return format(dateObj, "EEEE, dd 'de' MMMM 'às' HH:mm'h'", { locale: ptBR });
        } catch {
            return "data inválida";
        }
    };

    const getDuration = () => {
        const pricing = pricingOptions.find(p => p.id === appointment.pricingId);
        return pricing ? `${pricing.hours} ${pricing.hours > 1 ? 'horas' : 'hora'}` : 'duração indefinida';
    };

    const getLocation = () => {
        const location = locationOptions.find(l => l.id === appointment.location);
        return location ? location.label.toLowerCase() : 'local a definir';
    };

    const getIntention = () => {
        const intention = intentionOptions.find(i => i.id === appointment.intention);
        return intention ? intention.label.toLowerCase() : 'uma ótima experiência';
    }

    const getFantasies = () => {
        if (!appointment.fantasies) return "";
        const fantasyIds = appointment.fantasies.split(',');
        const selectedFantasies = fantasyIds.map(id => fantasyOptions.find(f => f.id === id)?.label).filter(Boolean);
        if (selectedFantasies.length === 0) return "";

        return `\n🤫 **Suas escolhas:** _${selectedFantasies.join(', ')}_`;
    }

    const confirmationMessage = `Oii, tudo bem? Vi que você agendou nosso encontro, que demais! 😍\n\nAnalisei suas escolhas e já anotei tudo na minha agenda:\n🗓️ **Data e Hora:** ${formatDate()}\n📍 **Local:** ${getLocation()}\n⏳ **Duração:** ${getDuration()}\n✨ **Intenção:** ${getIntention()}${getFantasies()}\n\nEstou super ansiosa! Confirma que está tudo certinho pra você?`;
    
    return {
        start_confirmation: {
            text: confirmationMessage,
            options: [
                { text: "Perfeito! Confirmadíssimo! 🔥", nextStep: 'confirmation_response' },
                { text: "Isso mesmo! Mal posso esperar.", nextStep: 'confirmation_response' }
            ]
        },
        confirmation_response: {
            text: "Maravilha! Fico muito feliz. 😊\n\nPode ficar tranquilo, nosso encontro está 100% garantido. No dia, te mando uma mensagem por aqui para acertarmos os últimos detalhes. Até lá! Beijos.",
            options: [] // End of automated conversation
        },
        // Fallback steps from the old script, just in case.
        start: {
            text: "Oii, tudo bem? Vi que agendou nosso encontro. Para qual dia e horário?",
            options: [{ text: "Confirmar detalhes.", nextStep: 'confirmation_response' }]
        }
    };
};
