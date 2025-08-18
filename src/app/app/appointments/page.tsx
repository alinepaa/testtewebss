
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/lib/firebase';
import { ref, onValue } from 'firebase/database';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Calendar, User } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Appointment {
    id: string;
    profileId: string;
    profileName: string;
    profilePhoto: string;
    date: string; // ISO string format e.g. "2024-09-21T19:00"
    conversationStep?: string;
}

export default function AppointmentsPage() {
    const { user } = useAuth();
    const [confirmedAppointments, setConfirmedAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            const appointmentsRef = ref(db, `appointments/${user.uid}`);
            const unsubscribe = onValue(appointmentsRef, (snapshot) => {
                const data = snapshot.val();
                const appointmentsList: Appointment[] = [];
                if (data) {
                    for (const key in data) {
                        const appointment = { ...data[key], id: key };
                        // Check if the conversation is finished
                        if (appointment.conversationStep === 'location_choice') {
                            appointmentsList.push(appointment);
                        }
                    }
                }
                setConfirmedAppointments(appointmentsList.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
                setLoading(false);
            });

            return () => unsubscribe();
        } else {
            setLoading(false);
        }
    }, [user]);

    const formatDate = (dateString: string) => {
        try {
            const date = parseISO(dateString);
            return format(date, "EEEE, dd 'de' MMMM 'de' yyyy 'às' HH:mm'h'", { locale: ptBR });
        } catch (error) {
            console.error("Error formatting date:", dateString, error);
            // Fallback for old date format
            const date = new Date(dateString);
            if (!isNaN(date.getTime())) {
                date.setDate(date.getDate() + 1);
                return format(date, "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR });
            }
            return "Data inválida";
        }
    };

    return (
        <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fadeIn">
            <h1 className="text-3xl font-bold tracking-tight">Seus Agendamentos</h1>
            <p className="text-muted-foreground mt-2">Aqui estão seus encontros confirmados.</p>
            
            {loading ? (
                 <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(3)].map((_, i) => (
                        <Card key={i} className="bg-secondary/50 animate-pulse">
                            <CardHeader className="flex flex-row items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-muted" />
                                <div className="w-full space-y-2">
                                     <div className="h-4 w-3/4 rounded bg-muted"/>
                                     <div className="h-4 w-1/2 rounded bg-muted"/>
                                </div>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            ) : confirmedAppointments.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {confirmedAppointments.map((appt, index) => (
                        <Card key={appt.id} className="bg-secondary/50 hover:bg-secondary/80 transition-colors animate-card-in" style={{ '--delay': `${index * 100}ms` } as React.CSSProperties}>
                            <CardHeader>
                                <div className="flex items-center gap-4 mb-4">
                                    <Avatar className="h-16 w-16 border-2 border-primary">
                                        <AvatarImage src={appt.profilePhoto} alt={appt.profileName} />
                                        <AvatarFallback>{appt.profileName?.[0]}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <CardTitle className="text-2xl">{appt.profileName}</CardTitle>
                                        <CardDescription>Encontro confirmado</CardDescription>
                                    </div>
                                </div>
                               
                                <div className="flex items-center gap-3 text-sm font-semibold text-primary bg-primary/10 p-3 rounded-md">
                                    <Calendar className="h-5 w-5" />
                                    <span>{formatDate(appt.date)}</span>
                                </div>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-center mt-20">
                     <div className="p-4 bg-secondary rounded-full mb-4">
                        <Calendar className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <h2 className="text-2xl font-bold">Nenhum agendamento confirmado</h2>
                    <p className="text-muted-foreground mt-2">
                        Complete a conversa com um perfil para seu encontro aparecer aqui.
                    </p>
                </div>
            )}
        </main>
    );
}

    
