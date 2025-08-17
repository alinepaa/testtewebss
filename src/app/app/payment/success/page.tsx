
'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useToast } from "@/hooks/use-toast";
import { db } from '@/lib/firebase';
import { ref, set, get, update, runTransaction } from "firebase/database";
import { mockProfiles, pricingOptions } from '@/lib/data';
import { CheckCircle } from 'lucide-react';
import { locationOptions } from '../../profile/[id]/page';

function PaymentSuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();

    useEffect(() => {
        const processAppointment = async () => {
            const profileId = searchParams.get('profileId');
            const userId = searchParams.get('userId');
            const date = searchParams.get('date');
            const pricingId = searchParams.get('pricingId');
            const locationId = searchParams.get('location');
            const intentionId = searchParams.get('intention');
            const fantasies = searchParams.get('fantasies');
            const useBalance = searchParams.get('useBalance') === 'true';

            if (!profileId || !userId || !date || !pricingId || !locationId || !intentionId) {
                toast({
                    title: "Erro de Confirmação",
                    description: "Dados do agendamento incompletos. Por favor, tente novamente.",
                    variant: "destructive",
                });
                router.push('/app');
                return;
            }

            const selectedProfile = mockProfiles.find(p => p.id.toString() === profileId);
            const selectedLocation = locationOptions.find(l => l.id === locationId);
            const selectedPricing = pricingOptions.find(p => p.id === pricingId);


            if (!selectedProfile || !selectedLocation || !selectedPricing) {
                toast({
                    title: "Erro de Confirmação",
                    description: "Detalhes do agendamento inválidos.",
                    variant: "destructive",
                });
                router.push('/app');
                return;
            }

            const price = selectedPricing.price;

            // Handle payment with balance
            if (useBalance) {
                const userRef = ref(db, `users/${userId}`);
                try {
                    await runTransaction(userRef, (currentUser) => {
                        if (currentUser) {
                            if (currentUser.balance >= price) {
                                currentUser.balance -= price;
                            } else {
                                // Not enough balance, abort transaction
                                return; 
                            }
                        }
                        return currentUser;
                    });
                } catch (error) {
                     toast({
                        title: "Erro no Pagamento com Saldo",
                        description: "Não foi possível usar seu saldo. Tente novamente.",
                        variant: "destructive",
                    });
                    router.push(`/app/profile/${profileId}`);
                    return;
                }
            }


             // Format the confirmation message for the chat
            const confirmationText = `Vi que você agendou nosso encontro! 😍 Já anotei aqui: dia ${date.split('T')[0]} às ${date.split('T')[1]}, para passarmos ${selectedPricing.hours}h juntos em um(a) ${selectedLocation.label.toLowerCase()}. Mal posso esperar!`;

            try {
                // 1. Create appointment for the current user
                const appointmentData = {
                    id: selectedProfile.id.toString(),
                    profileId: selectedProfile.id.toString(),
                    profileName: selectedProfile.name,
                    profilePhoto: selectedProfile.photos[0],
                    date: date,
                    price: price, // Store the price paid
                    pricingId: pricingId,
                    location: locationId,
                    intention: intentionId,
                    fantasies: fantasies || '',
                    lastMessage: confirmationText,
                    conversationStep: 'start_confirmation'
                };
                const appointmentRef = ref(db, `appointments/${userId}/${selectedProfile.id}`);
                await set(appointmentRef, appointmentData);

                // 2. Create appointment for the other user (the profile)
                const userProfileRef = ref(db, `users/${userId}`);
                const userProfileSnapshot = await get(userProfileRef);
                const userProfile = userProfileSnapshot.val() || { name: "Novo Match", photoURL: `https://placehold.co/100x100.png`};
                
                const otherUserAppointmentData = {
                    id: userId,
                    profileId: userId,
                    profileName: userProfile.name || "Novo Match",
                    profilePhoto: userProfile.photoURL || `https://placehold.co/100x100.png`,
                    date: date,
                    price: price, // Store the price paid
                    pricingId: pricingId,
                    location: locationId,
                    intention: intentionId,
                    fantasies: fantasies || '',
                    lastMessage: confirmationText,
                    conversationStep: 'start_confirmation'
                };
                const otherUserAppointmentRef = ref(db, `appointments/${selectedProfile.id}/${userId}`);
                await set(otherUserAppointmentRef, otherUserAppointmentData);

                toast({
                    title: "Pagamento Confirmado!",
                    description: `Sua conversa com ${selectedProfile.name} começou.`,
                    variant: "default"
                });

                // Redirect to messages page after a short delay
                setTimeout(() => {
                    router.push('/app/messages');
                }, 2000);


            } catch (error) {
                console.error("Failed to create appointment:", error);
                toast({
                    title: "Erro ao Agendar",
                    description: "Não foi possível registrar seu encontro. Contate o suporte.",
                    variant: "destructive",
                });
                router.push('/app');
            }
        };

        processAppointment();

    }, [router, searchParams, toast]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4 animate-pulse" />
            <h1 className="text-2xl font-bold mb-2">Confirmando seu agendamento...</h1>
            <p className="text-muted-foreground">Seu pagamento foi aprovado! Estamos preparando tudo para você.</p>
            <p className="text-muted-foreground mt-1">Você será redirecionado em instantes.</p>
        </div>
    );
}


export default function PaymentSuccessPage() {
    return (
        <Suspense fallback={<div>Carregando...</div>}>
            <PaymentSuccessContent />
        </Suspense>
    );
}
