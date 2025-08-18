
'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useToast } from "@/hooks/use-toast";
import { db } from '@/lib/firebase';
import { ref, set, get, update, runTransaction, remove, query, orderByChild, equalTo } from "firebase/database";
import { mockProfiles, pricingOptions } from '@/lib/data';
import { CheckCircle } from 'lucide-react';
import { locationOptions } from '../../profile/[id]/page';
import { useAuth } from '@/components/auth-provider';

interface PendingCheckoutData {
    profileId: string;
    date: string;
    pricingId: string;
    location: string;
    intention: string;
    fantasies: string;
    useBalance: string;
    createdAt: number;
}

function PaymentSuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();
    const { user } = useAuth();

    useEffect(() => {
        const processAppointment = async () => {
            const customerEmail = searchParams.get('customer_email');

            // Scenario 1: Payment with balance, parameters are in the URL
            const useBalance = searchParams.get('useBalance') === 'true';
            if (useBalance) {
                const profileId = searchParams.get('profileId');
                const userId = searchParams.get('userId');
                const date = searchParams.get('date');
                // ... get all other params
                if (!profileId || !userId || !date) {
                    toast({ title: "Erro", description: "Dados do agendamento com saldo incompletos.", variant: "destructive" });
                    router.push('/app');
                    return;
                }
                await finalizeAppointment({
                    profileId,
                    userId,
                    date,
                    pricingId: searchParams.get('pricingId') || '',
                    location: searchParams.get('location') || '',
                    intention: searchParams.get('intention') || '',
                    fantasies: searchParams.get('fantasies') || '',
                    useBalance: true
                });
                return;
            }

            // Scenario 2: Payment via external checkout, find user by email
            if (!customerEmail) {
                toast({ title: "Erro de Confirmação", description: "Email do cliente não encontrado. O pagamento não pode ser processado.", variant: "destructive" });
                router.push('/app');
                return;
            }
            
            if (!user) {
                 toast({ title: "Aguardando login...", description: "Você precisa estar logado para finalizar o agendamento.", variant: "default" });
                 // We don't return here. The user object will become available shortly.
                 return;
            }
            
            if (user.email?.toLowerCase() !== customerEmail.toLowerCase()) {
                toast({ title: "Erro de Segurança", description: "O email do pagamento não corresponde ao usuário logado.", variant: "destructive" });
                router.push('/app');
                return;
            }

            const pendingCheckoutRef = ref(db, `pending_checkouts/${user.uid}`);
            const snapshot = await get(pendingCheckoutRef);

            if (!snapshot.exists()) {
                toast({ title: "Erro de Confirmação", description: "Nenhuma reserva pendente encontrada para este usuário.", variant: "destructive" });
                router.push('/app');
                return;
            }

            const pendingData: PendingCheckoutData = snapshot.val();

            // Optional: Check if the checkout is too old (e.g., > 1 hour)
            const oneHour = 60 * 60 * 1000;
            if (Date.now() - pendingData.createdAt > oneHour) {
                toast({ title: "Sessão Expirada", description: "Sua sessão de pagamento expirou. Por favor, tente novamente.", variant: "destructive" });
                remove(pendingCheckoutRef);
                router.push('/app');
                return;
            }

            await finalizeAppointment({ ...pendingData, userId: user.uid, useBalance: false });
            await remove(pendingCheckoutRef);
        };

        processAppointment();

    }, [router, searchParams, toast, user]);


    const finalizeAppointment = async (details: {
        profileId: string;
        userId: string;
        date: string;
        pricingId: string;
        location: string;
        intention: string;
        fantasies: string;
        useBalance: boolean;
    }) => {

        const { profileId, userId, date, pricingId, location, intention, fantasies, useBalance } = details;

        const selectedProfile = mockProfiles.find(p => p.id.toString() === profileId);
        const selectedLocation = locationOptions.find(l => l.id === location);
        const selectedPricing = pricingOptions.find(p => p.id === pricingId);

        if (!selectedProfile || !selectedLocation || !selectedPricing) {
            toast({ title: "Erro de Confirmação", description: "Detalhes do agendamento inválidos.", variant: "destructive" });
            router.push('/app');
            return;
        }

        const price = selectedPricing.price;

        if (useBalance) {
            const userRef = ref(db, `users/${userId}`);
            try {
                const transactionResult = await runTransaction(userRef, (currentUser) => {
                    if (currentUser) {
                        if ((currentUser.balance || 0) >= price) {
                            currentUser.balance -= price;
                        } else {
                            // Abort transaction
                            return;
                        }
                    }
                    return currentUser;
                });
                 if (!transactionResult.committed) {
                     toast({ title: "Saldo Insuficiente", description: "Ocorreu um erro ao usar seu saldo.", variant: "destructive" });
                     router.push(`/app/profile/${profileId}`);
                     return;
                 }
            } catch (error) {
                 toast({ title: "Erro no Pagamento com Saldo", description: "Não foi possível usar seu saldo.", variant: "destructive" });
                 router.push(`/app/profile/${profileId}`);
                 return;
            }
        }

        const confirmationText = `Vi que você agendou nosso encontro! 😍 Já anotei aqui: dia ${date.split('T')[0]} às ${date.split('T')[1]}, para passarmos ${selectedPricing.hours}h juntos em um(a) ${selectedLocation.label.toLowerCase()}. Mal posso esperar!`;

        try {
            const appointmentData = {
                id: selectedProfile.id.toString(),
                profileId: selectedProfile.id.toString(),
                profileName: selectedProfile.name,
                profilePhoto: selectedProfile.photos[0],
                date: date,
                price: price,
                pricingId: pricingId,
                location: location,
                intention: intention,
                fantasies: fantasies || '',
                lastMessage: confirmationText,
                conversationStep: 'start_confirmation'
            };
            const appointmentRef = ref(db, `appointments/${userId}/${selectedProfile.id}`);
            await set(appointmentRef, appointmentData);

            const userProfileRef = ref(db, `users/${userId}`);
            const userProfileSnapshot = await get(userProfileRef);
            const userProfile = userProfileSnapshot.val() || { name: "Novo Match", photoURL: `https://placehold.co/100x100.png`};

            const otherUserAppointmentData = {
                id: userId,
                profileId: userId,
                profileName: userProfile.name || "Novo Match",
                profilePhoto: userProfile.photoURL || `https://placehold.co/100x100.png`,
                date: date,
                price: price,
                pricingId: pricingId,
                location: location,
                intention: intention,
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

            setTimeout(() => {
                router.push('/app/messages');
            }, 2000);

        } catch (error) {
            console.error("Failed to create appointment:", error);
            toast({ title: "Erro ao Agendar", description: "Não foi possível registrar seu encontro. Contate o suporte.", variant: "destructive" });
            router.push('/app');
        }
    };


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
        <Suspense fallback={<div className="flex flex-col items-center justify-center min-h-screen text-center p-4"><div>Carregando...</div></div>}>
            <AuthProvider>
                 <PaymentSuccessContent />
            </AuthProvider>
        </Suspense>
    );
}
