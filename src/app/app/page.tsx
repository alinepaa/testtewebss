'use client';

import { useState } from 'react';
import { mockProfiles } from '@/lib/data';
import type { Profile } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, MapPin, Clock, Send } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Calendar } from '@/components/ui/calendar';
import { addDays, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/lib/firebase';
import { ref, push, set } from "firebase/database";
import { useRouter } from 'next/navigation';

const pricingOptions = [
    { hours: 1, price: 50, id: '1' },
    { hours: 2, price: 100, id: '2' },
    { hours: 5, price: 150, id: '3' },
];

const suggestedMessages = [
    "Olá! Tudo bem? Ansiosa para o nosso encontro.",
    "Oi! Acabei de agendar. Qual o melhor horário para você?",
    "Hey! Que tal combinarmos os detalhes do nosso encontro por aqui?",
]

export default function DiscoverPage() {
  const [profiles] = useState<Profile[]>(mockProfiles);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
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

  const handleSendMessage = async () => {
    if (!user || !selectedProfile || !message.trim()) return;
    setIsSending(true);

    const chatId = [user.uid, selectedProfile.id].sort().join('_');
    const messagesRef = ref(db, `messages/${chatId}`);
    const newMessageRef = push(messagesRef);

    try {
        await set(newMessageRef, {
            text: message,
            senderId: user.uid,
            receiverId: selectedProfile.id,
            timestamp: Date.now(),
        });
        
        const appointmentRef = ref(db, `appointments/${user.uid}`);
        const newAppointmentRef = push(appointmentRef);
        await set(newAppointmentRef, {
            profileId: selectedProfile.id,
            profileName: selectedProfile.name,
            profilePhoto: selectedProfile.photos[0],
            date: format(selectedDate!, "yyyy-MM-dd"),
            pricingId: selectedPricingId,
            lastMessage: message,
        });
        
        toast({
          title: "Mensagem Enviada!",
          description: `Sua conversa com ${selectedProfile.name} começou.`,
        });
        closeDialog();
        router.push('/app/messages');
    } catch(error) {
        toast({
            title: "Erro",
            description: "Não foi possível enviar a mensagem.",
            variant: "destructive",
        })
    } finally {
        setIsSending(false);
    }
  }

  const openDialog = (profile: Profile) => {
    setSelectedProfile(profile);
    setCurrentStep('details');
  }

  const closeDialog = () => {
    setSelectedProfile(null);
    setCurrentStep('details');
    setSelectedDate(undefined);
    setSelectedPricingId(undefined);
    setMessage('');
  };

  const sixDaysFromNow = addDays(new Date(), 6);

  const renderContent = () => {
    if (!selectedProfile) return null;

    switch (currentStep) {
        case 'details':
            return (
                <>
                  <DialogHeader>
                    <div className="relative h-64 w-full rounded-t-lg overflow-hidden">
                        <Image
                            src={selectedProfile.photos[0]}
                            alt={selectedProfile.name}
                            layout="fill"
                            objectFit="cover"
                            data-ai-hint="woman portrait"
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
                    </div>
                    <div className="p-6 pt-4">
                        <DialogTitle className="text-3xl font-bold">{selectedProfile.name}, {selectedProfile.age}</DialogTitle>
                        <DialogDescription className="flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4" />
                            A {selectedProfile.distance} km de distância
                        </DialogDescription>
                    </div>
                  </DialogHeader>
                  <div className="px-6 pb-6 space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Sobre mim</h4>
                      <p className="text-muted-foreground">{selectedProfile.bio}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Interesses</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProfile.interests.map(interest => (
                          <Badge key={interest} variant="outline" className="text-sm">{interest}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <DialogFooter className="p-6 pt-0 bg-secondary">
                      <DialogClose asChild>
                        <Button variant="ghost">Fechar</Button>
                      </DialogClose>
                      <Button onClick={handleScheduleClick} className="bg-primary hover:bg-primary/90 font-bold">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        Agendar Encontro
                      </Button>
                  </DialogFooter>
                </>
            );
        case 'calendar':
            return (
                 <>
                    <DialogHeader>
                        <DialogTitle>Escolha uma data</DialogTitle>
                        <DialogDescription>Selecione o melhor dia para encontrar {selectedProfile.name}.</DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-center">
                        <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={handleDateSelect}
                            disabled={{ before: sixDaysFromNow }}
                            locale={ptBR}
                            initialFocus
                        />
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setCurrentStep('details')}>Voltar</Button>
                        <Button onClick={handleDateConfirm} disabled={!selectedDate}>
                            Confirmar Data
                        </Button>
                    </DialogFooter>
                </>
            );
        case 'pricing':
            return (
                <>
                    <DialogHeader>
                        <DialogTitle>Escolha a duração do encontro</DialogTitle>
                        <DialogDescription>Selecione o tempo e veja os valores para o seu encontro com {selectedProfile.name}.</DialogDescription>
                    </DialogHeader>
                    <div className="p-6 pt-2">
                        <RadioGroup value={selectedPricingId} onValueChange={setSelectedPricingId}>
                            <div className="space-y-4">
                                {pricingOptions.map((option) => (
                                    <Label key={option.id} htmlFor={option.id} className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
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
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setCurrentStep('calendar')}>Voltar</Button>
                        <Button onClick={handlePricingConfirm} disabled={!selectedPricingId}>
                            Confirmar e Enviar Mensagem
                        </Button>
                    </DialogFooter>
                </>
            );
        case 'messaging':
            return (
                 <>
                    <DialogHeader>
                        <DialogTitle>Envie sua primeira mensagem</DialogTitle>
                        <DialogDescription>Dê o primeiro passo para conhecer {selectedProfile.name}.</DialogDescription>
                    </DialogHeader>
                    <div className="p-6 pt-2 space-y-4">
                       <Textarea 
                         placeholder={`Digite sua mensagem para ${selectedProfile.name}...`}
                         rows={4}
                         value={message}
                         onChange={(e) => setMessage(e.target.value)}
                       />
                       <div className="flex flex-col sm:flex-row gap-2">
                        {suggestedMessages.map((msg, i) => (
                            <Button key={i} variant="outline" size="sm" onClick={() => setMessage(msg)}>
                                {msg}
                            </Button>
                        ))}
                       </div>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setCurrentStep('pricing')}>Voltar</Button>
                        <Button onClick={handleSendMessage} disabled={!message.trim() || isSending}>
                           {isSending ? 'Enviando...' : (
                                <>
                                 <Send className="mr-2 h-4 w-4" />
                                 Enviar Mensagem
                                </>
                           )}
                        </Button>
                    </DialogFooter>
                </>
            )
    }
  }

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Descobrir</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {profiles.map((profile) => (
          <Card 
            key={profile.id} 
            className="group relative overflow-hidden rounded-lg cursor-pointer transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30"
            onClick={() => openDialog(profile)}
          >
            <Image
              src={profile.photos[0]}
              alt={profile.name}
              width={300}
              height={400}
              className="object-cover w-full h-full"
              data-ai-hint="woman portrait"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
            <div className="absolute bottom-0 left-0 p-3 text-white">
              <h3 className="font-bold text-lg">{profile.name}, {profile.age}</h3>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedProfile} onOpenChange={(isOpen) => !isOpen && closeDialog()}>
        <DialogContent className="sm:max-w-[425px] md:max-w-[600px] bg-secondary border-none p-0 overflow-hidden">
          {renderContent()}
        </DialogContent>
      </Dialog>
    </main>
  );
}
