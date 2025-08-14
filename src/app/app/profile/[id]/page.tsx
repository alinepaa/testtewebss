'use client';

import { useState, use } from 'react';
import { mockProfiles } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, MapPin, Clock, Send, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Calendar } from '@/components/ui/calendar';
import { addDays, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/lib/firebase';
import { ref, push, set, get, update, serverTimestamp } from "firebase/database";
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

const pricingOptions = [
    { hours: 1, price: 50, id: '1' },
    { hours: 2, price: 100, id: '2' },
    { hours: 5, price: 150, id: '3' },
];

const suggestedMessages = [
    "Olá! Adorei seu perfil. Ansioso para o nosso encontro.",
    "Oi! Acabei de agendar. Que tal combinarmos o melhor horário para você?",
    "E aí! Tudo certo para o nosso encontro? Podemos combinar os detalhes por aqui.",
];

export default function ProfileDetailPage({ params }: { params: { id: string } }) {
  const profileId = parseInt(use(params).id, 10);
  const selectedProfile = mockProfiles.find(p => p.id === profileId);

  const [currentStep, setCurrentStep] = useState<'details' | 'calendar' | 'pricing' | 'messaging'>('details');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedPricingId, setSelectedPricingId] = useState<string | undefined>();
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const router = useRouter();

  const handleScheduleClick = () => {
    setCurrentStep('calendar');
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
  }

  const handleDateConfirm = () => {
      if(selectedDate) {
        setCurrentStep('pricing');
      }
  }

  const handlePricingConfirm = () => {
    if (selectedPricingId) {
      setCurrentStep('messaging');
    }
  }

 const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!user || !selectedProfile || !message.trim() || isSending) return;
    setIsSending(true);

    try {
        const chatId = [user.uid, selectedProfile.id.toString()].sort().join('_');
        const messagesRef = ref(db, `messages/${chatId}`);

        const snapshot = await get(messagesRef);
        const userMessagesCount = Object.values(snapshot.val() || {}).filter((msg: any) => msg.senderId === user.uid).length;
        
        // 1. Create appointment for the current user
        const appointmentRef = ref(db, `appointments/${user.uid}/${selectedProfile.id}`);
        await set(appointmentRef, {
            id: selectedProfile.id.toString(),
            profileId: selectedProfile.id.toString(),
            profileName: selectedProfile.name,
            profilePhoto: selectedProfile.photos[0],
            date: format(selectedDate!, "yyyy-MM-dd"),
            pricingId: selectedPricingId,
            lastMessage: message,
        });

        // 2. Create appointment for the other user (the profile)
        const userProfileRef = ref(db, `users/${user.uid}`);
        const userProfileSnapshot = await get(userProfileRef);
        const userProfile = userProfileSnapshot.val() || { displayName: "Novo Match", photoURL: `https://placehold.co/100x100.png`};
        
        const otherUserAppointmentRef = ref(db, `appointments/${selectedProfile.id}/${user.uid}`);
        await set(otherUserAppointmentRef, {
            id: user.uid,
            profileId: user.uid,
            profileName: userProfile.name || user.displayName || "Novo Match",
            profilePhoto: userProfile.photoURL || user.photoURL || `https://placehold.co/100x100.png`,
            date: format(selectedDate!, "yyyy-MM-dd"),
            pricingId: selectedPricingId,
            lastMessage: message,
        });

        // 3. Send the initial message
        const newMessageRef = push(messagesRef);
        await set(newMessageRef, {
            text: message,
            senderId: user.uid,
            receiverId: selectedProfile.id.toString(),
            timestamp: serverTimestamp(),
        });

         // 4. Trigger auto-reply if it's the first message
        if (userMessagesCount === 0) {
            setTimeout(async () => {
                const autoMessageRef1 = push(messagesRef);
                await set(autoMessageRef1, {
                    text: "Oii amor",
                    senderId: selectedProfile.id.toString(),
                    receiverId: user.uid,
                    timestamp: serverTimestamp(),
                });
                 await update(appointmentRef, { lastMessage: "Oii amor" });
                 await update(otherUserAppointmentRef, { lastMessage: "Oii amor" });

                setTimeout(async () => {
                    const autoMessageRef2 = push(messagesRef);
                    const finalMessage = "Estou ansiosa para nosso encontro, que hrs voce vai querer?";
                    await set(autoMessageRef2, {
                        text: finalMessage,
                        senderId: selectedProfile.id.toString(),
                        receiverId: user.uid,
                        timestamp: serverTimestamp(),
                    });
                     await update(appointmentRef, { lastMessage: finalMessage });
                    await update(otherUserAppointmentRef, { lastMessage: finalMessage });
                }, 1500);

            }, 1000);
        }
        
        toast({
          title: "Encontro Agendado e Mensagem Enviada!",
          description: `Sua conversa com ${selectedProfile.name} começou.`,
        });
        router.push('/app/messages');
    } catch(error) {
        console.error(error);
        toast({
            title: "Erro",
            description: "Não foi possível agendar ou enviar a mensagem.",
            variant: "destructive",
        })
    } finally {
        setIsSending(false);
    }
  }

  const sixDaysFromNow = addDays(new Date(), 6);

  if (!selectedProfile) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p>Perfil não encontrado.</p>
      </div>
    );
  }
  
  const renderContent = () => {
    switch (currentStep) {
        case 'calendar':
            return (
                 <Card className="w-full max-w-md mx-auto mt-8 border-none bg-secondary/50">
                     <CardContent className="p-6">
                        <h2 className="text-2xl font-bold text-center mb-2">Escolha uma data</h2>
                        <p className="text-muted-foreground text-center mb-4">Selecione o melhor dia para encontrar {selectedProfile.name}.</p>
                        <div className="flex justify-center p-4 border rounded-md bg-background">
                            <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={handleDateSelect}
                                disabled={{ before: sixDaysFromNow }}
                                locale={ptBR}
                                initialFocus
                            />
                        </div>
                        <div className="flex justify-between mt-6">
                            <Button variant="ghost" onClick={() => setCurrentStep('details')}>Voltar</Button>
                            <Button onClick={handleDateConfirm} disabled={!selectedDate} variant="accent">
                                Confirmar Data
                            </Button>
                        </div>
                     </CardContent>
                 </Card>
            );
        case 'pricing':
            return (
                <Card className="w-full max-w-md mx-auto mt-8 border-none bg-secondary/50">
                    <CardContent className="p-6">
                        <h2 className="text-2xl font-bold text-center mb-2">Escolha a duração</h2>
                        <p className="text-muted-foreground text-center mb-6">Selecione o tempo e veja os valores para o seu encontro.</p>
                        <RadioGroup value={selectedPricingId} onValueChange={setSelectedPricingId}>
                            <div className="space-y-4">
                                {pricingOptions.map((option) => (
                                    <Label key={option.id} htmlFor={option.id} className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent/20 hover:text-accent-foreground [&:has([data-state=checked])]:border-accent [&:has([data-state=checked])]:bg-accent/10">
                                        <div className="flex items-center gap-3">
                                            <Clock className="h-5 w-5" />
                                            <span className="font-bold">{option.hours} {option.hours > 1 ? 'horas' : 'hora'}</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-semibold text-lg">R$ {option.price},00</span>
                                            <RadioGroupItem value={option.id} id={option.id} />
                                        </div>
                                    </Label>
                                ))}
                            </div>
                        </RadioGroup>
                    <div className="flex justify-between mt-6">
                        <Button variant="ghost" onClick={() => setCurrentStep('calendar')}>Voltar</Button>
                        <Button onClick={handlePricingConfirm} disabled={!selectedPricingId} variant="accent">
                            Confirmar e Enviar Mensagem
                        </Button>
                    </div>
                    </CardContent>
                </Card>
            );
        case 'messaging':
             return (
                <Card className="w-full max-w-md mx-auto mt-8 overflow-hidden border-none bg-secondary/50">
                    <div className="p-4 border-b bg-secondary/50">
                         <div className="flex items-center gap-4">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={selectedProfile.photos[0]} alt={selectedProfile.name} />
                                <AvatarFallback>{selectedProfile.name[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h2 className="text-lg font-bold">Enviar mensagem para {selectedProfile.name}</h2>
                                <p className="text-sm text-muted-foreground">Dê o primeiro passo para o encontro.</p>
                            </div>
                        </div>
                    </div>
                    <CardContent className="p-6 space-y-4">
                        <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">Sugestões de mensagem:</p>
                             <div className="flex flex-col sm:flex-row gap-2">
                                {suggestedMessages.map((msg, i) => (
                                    <Button key={i} variant="outline" size="sm" className="text-left justify-start h-auto whitespace-normal" onClick={() => setMessage(msg)}>
                                        {msg}
                                    </Button>
                                ))}
                               </div>
                        </div>
                        <form className="flex items-center gap-2 w-full pt-4" onSubmit={handleSendMessage}>
                            <Input 
                                placeholder="Digite sua mensagem..." 
                                className="flex-1 bg-background" 
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                            <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90" disabled={!message.trim() || isSending}>
                                {isSending ? <div className="h-5 w-5 border-2 border-t-transparent rounded-full animate-spin" /> : <Send className="h-5 w-5" />}
                            </Button>
                        </form>
                    </CardContent>
                    <div className="bg-secondary/50 p-4 border-t">
                        <Button variant="ghost" onClick={() => setCurrentStep('pricing')}>Voltar</Button>
                    </div>
                </Card>
            )
        default:
          return null;
    }
  }

  return (
    <main className="flex-1">
      {currentStep === 'details' ? (
        <>
            <div className="fixed top-4 left-4 z-20">
                <Button onClick={() => router.back()} size="icon" variant="secondary" className="rounded-full bg-background/50 hover:bg-background/80 backdrop-blur-sm">
                    <ArrowLeft className="h-5 w-5" />
                </Button>
            </div>
            <div className="relative w-full h-[60vh] md:h-[70vh]">
              <Image
                src={selectedProfile.photos[0]}
                alt={selectedProfile.name}
                fill
                className="object-cover"
                data-ai-hint="woman portrait"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent z-10" />
            </div>
            <div className="p-4 sm:p-6 relative -mt-20 sm:-mt-32 z-10 max-w-4xl mx-auto w-full">
                <Card className="bg-secondary/80 backdrop-blur-sm border-white/10">
                    <CardContent className="p-6">
                        <div className='flex justify-between items-start'>
                            <div>
                                <div className="flex items-center gap-3">
                                     <h1 className="text-4xl font-bold">{selectedProfile.name}, {selectedProfile.age}</h1>
                                     <ShieldCheck className="h-7 w-7 text-green-400" />
                                </div>
                                <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    A {selectedProfile.distance} km de distância
                                </div>
                            </div>
                            {selectedProfile.isOnline && (
                                <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm text-foreground py-1 px-3 rounded-full text-sm font-semibold border border-green-500/50">
                                    <span className="relative flex h-2.5 w-2.5">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                    </span>
                                    Online
                                </div>
                            )}
                        </div>
                        <div className="mt-6">
                            <h4 className="font-semibold mb-2 text-lg">Sobre mim</h4>
                            <p className="text-muted-foreground whitespace-pre-wrap">{selectedProfile.bio}</p>
                        </div>
                        <div className="mt-6">
                            <h4 className="font-semibold mb-2 text-lg">Interesses</h4>
                            <div className="flex flex-wrap gap-2">
                                {selectedProfile.interests.map(interest => (
                                <Badge key={interest} variant="secondary" className="text-sm bg-primary/20 text-primary-foreground border-primary/50">{interest}</Badge>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="mt-6 flex justify-center">
                    <Button onClick={handleScheduleClick} size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg py-7 px-10 rounded-full shadow-lg shadow-accent/20 transform hover:scale-105 transition-transform duration-300">
                        <CalendarIcon className="mr-2 h-5 w-5" />
                        Agendar Encontro
                    </Button>
                </div>
            </div>
        </>
      ) : (
        <div className="p-4 sm:p-6 lg:p-8">
          {renderContent()}
        </div>
      )}
    </main>
  );
}
