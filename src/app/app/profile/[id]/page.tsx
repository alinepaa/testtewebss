
'use client';

import { useState, use, useEffect } from 'react';
import { mockProfiles } from '@/lib/data';
import type { Profile } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, MapPin, Clock, Send, ArrowLeft, ShieldCheck, CheckCircle, Star, ThumbsUp, ThumbsDown, HelpCircle, MessageSquare, Flame, Map, PartyPopper, Home, Hotel, GlassWater, Handshake, Moon, BedDouble, HeartPulse, Sparkles, Wand2, Eye, Wallet, Sparkle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { addDays, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/lib/firebase';
import { get, ref, runTransaction, set, serverTimestamp } from "firebase/database";
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';
import { pricingOptions } from '@/lib/data';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';


const allDaysOfWeek = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

const availableTimes = ['09:00', '11:00', '13:00', '15:00', '17:00', '21:00', '23:00'];

export const locationOptions = [
    { id: 'bar', label: 'Barzinho ou Restaurante', icon: Map },
    { id: 'festa', label: 'Festa ou Balada', icon: PartyPopper },
    { id: 'minha-casa', label: 'Na minha casa', icon: Home },
    { id: 'motel', label: 'Motel', icon: Hotel },
];

export const intentionOptions = [
    { id: 'jantar', label: 'Um jantar e uma boa conversa', icon: GlassWater },
    { id: 'festa', label: 'Uma noite mais agitada', icon: PartyPopper },
    { id: 'sexo', label: 'Momento íntimo (sexo)', icon: BedDouble },
    { id: 'evento', label: 'Apenas uma companhia para um evento', icon: Handshake },
];

export const fantasyOptions = [
    { id: 'oral', label: 'Um oral delicioso, para você se perder em cada detalhe da minha intimidade.', icon: HeartPulse },
    { id: 'anal', label: 'A entrega total para uma experiência anal sem tabus.', icon: Sparkles },
    { id: 'completo', label: 'A noite toda, em todas as posições que sua imaginação permitir.', icon: BedDouble },
    { id: 'fetiche', label: 'Sussurrar seu fetiche mais secreto no meu ouvido e vê-lo se tornar realidade.', icon: Wand2 },
];

const checkoutLinks: { [key: string]: string } = {
    '1': 'https://checkout.finalizaaqui.shop/VCCL1O8SC661',
    '2': 'https://checkout.finalizaaqui.shop/VCCL1O8SC662',
    '3': 'https://checkout.finalizaaqui.shop/VCCL1O8SC663',
};


// Helper to get next 8 days for scheduling
const getNextAvailableDays = (startDate: Date): Date[] => {
  const days = [];
  for (let i = 0; i < 8; i++) {
    days.push(addDays(startDate, i));
  }
  return days;
};

type Step = 'details' | 'introduction' | 'calendar' | 'timing' | 'location' | 'intention' | 'fantasy' | 'pricing';
const STEPS: Step[] = ['details', 'introduction', 'calendar', 'timing', 'location', 'intention', 'fantasy', 'pricing'];

const getStepIndex = (step: Step, hasFantasyStep: boolean) => {
    const relevantSteps = STEPS.filter(s => {
        if (s === 'details' || s === 'introduction') return false;
        if (!hasFantasyStep && s === 'fantasy') return false;
        return true;
    });
    return relevantSteps.indexOf(step);
};

const getTotalSteps = (hasFantasyStep: boolean) => {
    // We subtract 'details' and 'introduction', and potentially 'fantasy'
    return hasFantasyStep ? STEPS.length - 2 : STEPS.length - 3;
};

const getStepLabel = (step: Step) => {
    const labels: Record<string, string> = {
        calendar: "Data",
        timing: "Horário",
        location: "Local",
        intention: "Intenção",
        fantasy: "Fantasias",
        pricing: "Duração"
    };
    return labels[step];
}

const ProgressBar = ({ currentStep, hasFantasyStep }: { currentStep: Step, hasFantasyStep: boolean }) => {
    const totalSteps = getTotalSteps(hasFantasyStep);
    const currentIndex = getStepIndex(currentStep, hasFantasyStep);

    if (currentIndex < 0) return null; // Don't show progress bar on intro

    const progressPercentage = ((currentIndex + 1) / totalSteps) * 100;
    
    const relevantSteps = STEPS.filter(step => {
        if (step === 'details' || step === 'introduction') return false;
        if (!hasFantasyStep && step === 'fantasy') return false;
        return true;
    });

    return (
        <div className="w-full max-w-md mx-auto mb-6">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
                {relevantSteps.map((step, index) => (
                    <span key={step} className={cn(
                        "transition-colors",
                        index < currentIndex ? 'text-primary font-semibold' : '',
                        index === currentIndex ? 'text-accent font-bold' : ''
                    )}>
                        {getStepLabel(step)}
                    </span>
                ))}
            </div>
            <Progress value={progressPercentage} className="h-2" />
        </div>
    );
};


export default function ProfileDetailPage({ params }: { params: { id: string } }) {
  const profileId = use(params).id ? parseInt(use(params).id, 10) : 0;
  const selectedProfile = mockProfiles.find(p => p.id === profileId);

  const [currentStep, setCurrentStep] = useState<Step>('details');
  const [animationDirection, setAnimationDirection] = useState<'forward' | 'backward'>('forward');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | undefined>();
  const [selectedLocation, setSelectedLocation] = useState<string | undefined>();
  const [selectedIntention, setSelectedIntention] = useState<string | undefined>();
  const [selectedFantasies, setSelectedFantasies] = useState<string[]>([]);
  const [selectedPricingId, setSelectedPricingId] = useState<string | undefined>();
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const router = useRouter();
  const [viewCount, setViewCount] = useState<number | null>(null);
  const [userBalance, setUserBalance] = useState(0);

  useEffect(() => {
    if (user) {
        const userRef = ref(db, `users/${user.uid}/balance`);
        get(userRef).then((snapshot) => {
            if (snapshot.exists()) {
                setUserBalance(snapshot.val());
            }
        });
    }
  }, [user]);

  useEffect(() => {
    // This runs only on the client, preventing hydration mismatch
    setViewCount(Math.floor(Math.random() * 50) + 10); // Random number between 10 and 59
  }, []);
  
  const firstAvailableDate = addDays(new Date(), 5);
  const availableDays = getNextAvailableDays(firstAvailableDate);

  const goToStep = (step: Step) => {
    const currentIndex = STEPS.indexOf(currentStep);
    const nextIndex = STEPS.indexOf(step);
    setAnimationDirection(nextIndex > currentIndex ? 'forward' : 'backward');
    setCurrentStep(step);
  };


  const handleScheduleClick = () => {
    goToStep('introduction');
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
  }

  const handleDateConfirm = () => {
      if(selectedDate) {
        goToStep('timing');
      }
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  }

  const handleTimeConfirm = () => {
    if(selectedTime) {
      goToStep('location');
    }
  }

  const handleLocationConfirm = () => {
    if(selectedLocation) {
        goToStep('intention');
    }
  }

  const handleIntentionConfirm = () => {
    if(selectedIntention) {
        if(selectedIntention === 'sexo') {
            goToStep('fantasy');
        } else {
            goToStep('pricing');
        }
    }
  }
  
  const handleFantasyToggle = (fantasyId: string) => {
    setSelectedFantasies(prev => 
        prev.includes(fantasyId) 
            ? prev.filter(id => id !== fantasyId)
            : [...prev, fantasyId]
    );
  };

  const handleFantasyConfirm = () => {
    if(selectedFantasies.length > 0) {
        goToStep('pricing');
    }
  };

  const handlePricingConfirm = async (useBalance = false) => {
    if (user && selectedProfile && selectedDate && selectedTime && selectedLocation && selectedIntention && selectedPricingId) {
        setIsSending(true);

        const selectedPricing = pricingOptions.find(p => p.id === selectedPricingId);
        if (!selectedPricing) {
            toast({ title: "Erro", description: "Opção de preço inválida.", variant: 'destructive' });
            setIsSending(false);
            return;
        }

        if (useBalance && userBalance < selectedPricing.price) {
             toast({ title: "Saldo Insuficiente", description: "Você não tem saldo suficiente para este agendamento.", variant: 'destructive' });
             setIsSending(false);
             return;
        }

        const finalDate = format(selectedDate, "yyyy-MM-dd") + `T${selectedTime}`;

        // If using balance, process directly. Otherwise, save pending checkout and redirect.
        if (useBalance) {
             const params = new URLSearchParams({
                profileId: selectedProfile.id.toString(),
                userId: user.uid,
                date: finalDate,
                pricingId: selectedPricingId,
                location: selectedLocation,
                intention: selectedIntention,
                fantasies: selectedFantasies.join(','),
                useBalance: useBalance.toString()
            });
            router.push(`/app/payment/success?${params.toString()}`);
        } else {
            // Save pending checkout data to Firebase
            const pendingCheckoutRef = ref(db, `pending_checkouts/${user.uid}`);
            const pendingData = {
                profileId: selectedProfile.id.toString(),
                date: finalDate,
                pricingId: selectedPricingId,
                location: selectedLocation,
                intention: selectedIntention,
                fantasies: selectedFantasies.join(','),
                useBalance: 'false',
                createdAt: serverTimestamp()
            };
            
            try {
                await set(pendingCheckoutRef, pendingData);
                
                const checkoutUrl = checkoutLinks[selectedPricingId];

                if (!checkoutUrl) {
                    toast({ title: "Erro", description: "Link de pagamento não encontrado.", variant: 'destructive' });
                    setIsSending(false);
                    return;
                }

                toast({
                    title: "Redirecionando para o pagamento...",
                    description: "Você será levado para um ambiente seguro para finalizar a compra.",
                });

                window.location.href = checkoutUrl;
            } catch (error) {
                console.error("Failed to save pending checkout:", error);
                toast({ title: "Erro", description: "Não foi possível iniciar o pagamento. Tente novamente.", variant: 'destructive' });
                setIsSending(false);
            }
        }
    }
};
  

  if (!selectedProfile) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p>Perfil não encontrado.</p>
      </div>
    );
  }
  
  const renderContent = () => {
    const hasFantasyStep = selectedIntention === 'sexo';
    const selectedPricing = pricingOptions.find(p => p.id === selectedPricingId);
    const canUseBalance = selectedPricing ? userBalance >= selectedPricing.price : false;
    const animationClass = animationDirection === 'forward' ? 'animate-slide-in-from-right' : 'animate-slide-in-from-left';

    switch (currentStep) {
        case 'introduction':
            return (
                <Card className={cn("w-full max-w-md mx-auto mt-8 border-none bg-secondary/50", animationClass)}>
                     <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="p-4 bg-accent/10 rounded-full mb-4 border border-accent/20 animate-icon-in">
                            <Sparkle className="h-10 w-10 text-accent" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2 animate-title-in">Chega de Conversa Furada</h2>
                        <p className="text-muted-foreground mb-6 animate-desc-in">
                            Você está a poucos passos de **garantir** seu encontro com {selectedProfile.name}. Sem enrolação, sem "vamos ver", sem perda de tempo. Agende e o encontro **acontece**. Simples assim.
                        </p>
                        <div className="flex justify-center gap-4 w-full animate-step-item">
                             <Button variant="ghost" onClick={() => goToStep('details')}>Voltar ao Perfil</Button>
                             <Button onClick={() => goToStep('calendar')} variant="accent" className="transition-transform active:scale-95">
                                Começar Agendamento
                            </Button>
                        </div>
                     </CardContent>
                 </Card>
            );
        case 'calendar':
            return (
                 <Card className={cn("w-full max-w-md mx-auto mt-8 border-none bg-secondary/50", animationClass)}>
                     <CardContent className="p-6">
                        <ProgressBar currentStep={currentStep} hasFantasyStep={hasFantasyStep} />
                        <h2 className="text-2xl font-bold text-center mb-2 animate-title-in" style={{animationDelay: '100ms'}}>Escolha uma data</h2>
                        <p className="text-muted-foreground text-center mb-6 animate-desc-in" style={{animationDelay: '200ms'}}>
                            Para garantir a melhor experiência, {selectedProfile.name} está disponível para encontros a partir de <strong>{format(firstAvailableDate, "dd 'de' MMMM", { locale: ptBR })}</strong>.
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {availableDays.map((day, index) => (
                                <Button 
                                    key={day.toString()}
                                    variant={selectedDate && format(day, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd') ? 'accent' : 'outline'}
                                    className="flex flex-col h-auto py-3 transition-transform active:scale-95 animate-step-item"
                                    style={{'--delay': `${300 + index * 50}ms`} as React.CSSProperties}
                                    onClick={() => handleDateSelect(day)}
                                >
                                    <span className="font-bold text-lg capitalize">{format(day, 'eee', { locale: ptBR })}</span>
                                    <span className="text-sm">{format(day, 'dd/MM')}</span>
                                </Button>
                            ))}
                        </div>
                        <div className="flex justify-between mt-6 animate-step-item" style={{'--delay': '700ms'}}>
                            <Button variant="ghost" onClick={() => goToStep('introduction')}>Voltar</Button>
                            <Button onClick={handleDateConfirm} disabled={!selectedDate} variant="accent" className="transition-transform active:scale-95">
                                Confirmar Data
                            </Button>
                        </div>
                     </CardContent>
                 </Card>
            );
        case 'timing':
            return (
                 <Card className={cn("w-full max-w-md mx-auto mt-8 border-none bg-secondary/50", animationClass)}>
                     <CardContent className="p-6">
                        <ProgressBar currentStep={currentStep} hasFantasyStep={hasFantasyStep} />
                        <h2 className="text-2xl font-bold text-center mb-2 animate-title-in" style={{animationDelay: '100ms'}}>Escolha um horário</h2>
                        <p className="text-muted-foreground text-center mb-6 animate-desc-in" style={{animationDelay: '200ms'}}>
                            Para o dia {selectedDate && format(selectedDate, "dd/MM/yyyy", { locale: ptBR })}, qual horário prefere?
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {availableTimes.map((time, index) => (
                                <Button 
                                    key={time}
                                    variant={selectedTime === time ? 'accent' : 'outline'}
                                    className="flex flex-col h-auto py-3 transition-transform active:scale-95 animate-step-item"
                                    style={{'--delay': `${300 + index * 50}ms`} as React.CSSProperties}
                                    onClick={() => handleTimeSelect(time)}
                                >
                                    <span className="font-bold text-lg">{time}</span>
                                </Button>
                            ))}
                        </div>
                        <div className="flex justify-between mt-6 animate-step-item" style={{'--delay': '700ms'}}>
                            <Button variant="ghost" onClick={() => goToStep('calendar')}>Voltar</Button>
                            <Button onClick={handleTimeConfirm} disabled={!selectedTime} variant="accent" className="transition-transform active:scale-95">
                                Confirmar Horário
                            </Button>
                        </div>
                     </CardContent>
                 </Card>
            );
        case 'location':
            return (
                <Card className={cn("w-full max-w-md mx-auto mt-8 border-none bg-secondary/50", animationClass)}>
                    <CardContent className="p-6">
                        <ProgressBar currentStep={currentStep} hasFantasyStep={hasFantasyStep} />
                        <h2 className="text-2xl font-bold text-center mb-2 animate-title-in" style={{animationDelay: '100ms'}}>Onde será o encontro?</h2>
                        <p className="text-muted-foreground text-center mb-6 animate-desc-in" style={{animationDelay: '200ms'}}>Escolha o local que mais lhe agrada para a ocasião.</p>
                        <RadioGroup value={selectedLocation} onValueChange={setSelectedLocation}>
                            <div className="space-y-4">
                                {locationOptions.map((option, index) => {
                                    const Icon = option.icon;
                                    return (
                                        <Label key={option.id} htmlFor={option.id} className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent/20 hover:text-accent-foreground [&:has([data-state=checked])]:border-accent [&:has([data-state=checked])]:bg-accent/10 transition-all active:scale-95 animate-step-item" style={{'--delay': `${300 + index * 100}ms`} as React.CSSProperties}>
                                            <div className="flex items-center gap-3">
                                                <Icon className="h-5 w-5" />
                                                <span className="font-bold">{option.label}</span>
                                            </div>
                                            <RadioGroupItem value={option.id} id={option.id} />
                                        </Label>
                                    );
                                })}
                            </div>
                        </RadioGroup>
                    <div className="flex justify-between items-center gap-4 mt-6 animate-step-item" style={{'--delay': '700ms'}}>
                        <Button variant="ghost" onClick={() => goToStep('timing')}>Voltar</Button>
                        <Button onClick={handleLocationConfirm} disabled={!selectedLocation} variant="accent" className="transition-transform active:scale-95">
                           Confirmar Local
                        </Button>
                    </div>
                    </CardContent>
                </Card>
            );
        case 'intention':
            return (
                <Card className={cn("w-full max-w-md mx-auto mt-8 border-none bg-secondary/50", animationClass)}>
                    <CardContent className="p-6">
                        <ProgressBar currentStep={currentStep} hasFantasyStep={hasFantasyStep} />
                        <h2 className="text-2xl font-bold text-center mb-2 animate-title-in" style={{animationDelay: '100ms'}}>Qual a sua intenção?</h2>
                        <p className="text-muted-foreground text-center mb-6 animate-desc-in" style={{animationDelay: '200ms'}}>Nos conte o que você busca para que a experiência seja perfeita.</p>
                        <RadioGroup value={selectedIntention} onValueChange={setSelectedIntention}>
                            <div className="space-y-4">
                                {intentionOptions.map((option, index) => {
                                    const Icon = option.icon;
                                    return (
                                        <Label key={option.id} htmlFor={option.id} className="flex items-center gap-4 rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent/20 hover:text-accent-foreground [&:has([data-state=checked])]:border-accent [&:has([data-state=checked])]:bg-accent/10 transition-all active:scale-95 animate-step-item" style={{'--delay': `${300 + index * 100}ms`} as React.CSSProperties}>
                                            <Icon className="h-6 w-6 text-accent" />
                                            <div className="flex-1">
                                                <p className="font-bold">{option.label}</p>
                                            </div>
                                            <RadioGroupItem value={option.id} id={option.id} />
                                        </Label>
                                    );
                                })}
                            </div>
                        </RadioGroup>
                    <div className="flex justify-between items-center gap-4 mt-6 animate-step-item" style={{'--delay': '700ms'}}>
                        <Button variant="ghost" onClick={() => goToStep('location')}>Voltar</Button>
                        <Button onClick={handleIntentionConfirm} disabled={!selectedIntention} variant="accent" className="transition-transform active:scale-95">
                           Próximo Passo
                        </Button>
                    </div>
                    </CardContent>
                </Card>
            );
        case 'fantasy':
            return (
                <Card className={cn("w-full max-w-md mx-auto mt-8 border-none bg-secondary/50", animationClass)}>
                    <CardContent className="p-6">
                        <ProgressBar currentStep={currentStep} hasFantasyStep={hasFantasyStep} />
                        <h2 className="text-2xl font-bold text-center mb-2 animate-title-in" style={{animationDelay: '100ms'}}>O que você tem em mente?</h2>
                        <p className="text-muted-foreground text-center mb-6 animate-desc-in" style={{animationDelay: '200ms'}}>Selecione tudo o que te agrada. Esta noite, suas vontades são ordens.</p>
                        <div className="space-y-4">
                            {fantasyOptions.map((option, index) => {
                                const Icon = option.icon;
                                const isChecked = selectedFantasies.includes(option.id);
                                return (
                                    <Label key={option.id} htmlFor={option.id} className={cn("flex items-center gap-4 rounded-md border-2 bg-popover p-4 hover:bg-accent/20 hover:text-accent-foreground transition-all active:scale-95 animate-step-item", isChecked ? "border-accent bg-accent/10" : "border-muted")} style={{'--delay': `${300 + index * 100}ms`} as React.CSSProperties}>
                                        <Icon className="h-6 w-6 text-accent" />
                                        <div className="flex-1">
                                            <p className="font-bold">{option.label}</p>
                                        </div>
                                        <Checkbox id={option.id} checked={isChecked} onCheckedChange={() => handleFantasyToggle(option.id)} />
                                    </Label>
                                );
                            })}
                        </div>
                        <div className="flex justify-between items-center gap-4 mt-6 animate-step-item" style={{'--delay': '700ms'}}>
                            <Button variant="ghost" onClick={() => goToStep('intention')}>Voltar</Button>
                            <Button onClick={handleFantasyConfirm} disabled={selectedFantasies.length === 0} variant="accent" className="transition-transform active:scale-95">
                                Próximo Passo
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            );
        case 'pricing':
            return (
                <Card className={cn("w-full max-w-md mx-auto mt-8 border-none bg-secondary/50", animationClass)}>
                    <CardContent className="p-6">
                        <ProgressBar currentStep={currentStep} hasFantasyStep={hasFantasyStep} />
                        <div className="text-center mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg animate-title-in" style={{animationDelay: '100ms'}}>
                           <p className="font-bold text-green-400">Parabéns! Você ganhou 50% de desconto no seu primeiro agendamento.</p> 
                        </div>
                        <h2 className="text-2xl font-bold text-center mb-2 animate-desc-in" style={{animationDelay: '200ms'}}>Qual será a duração?</h2>
                        <p className="text-muted-foreground text-center mb-6 animate-desc-in" style={{animationDelay: '300ms'}}>Estamos quase lá! Escolha quanto tempo deseja reservar para esta experiência incrível.</p>
                        <RadioGroup value={selectedPricingId} onValueChange={setSelectedPricingId}>
                            <div className="space-y-4">
                                {pricingOptions.map((option, index) => (
                                    <Label key={option.id} htmlFor={option.id} className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent/20 hover:text-accent-foreground [&:has([data-state=checked])]:border-accent [&:has([data-state=checked])]:bg-accent/10 transition-all active:scale-95 animate-step-item" style={{'--delay': `${400 + index * 100}ms`} as React.CSSProperties}>
                                        <div className="flex items-center gap-3">
                                            <Clock className="h-5 w-5" />
                                            <span className="font-bold">{option.hours} {option.hours > 1 ? 'horas' : 'hora'}</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                             <span className="font-semibold text-lg text-green-400">R$ {option.price.toFixed(2).replace('.', ',')}</span>
                                             <span className="text-sm text-muted-foreground line-through">R$ {(option.price * 2).toFixed(2).replace('.', ',')}</span>
                                            <RadioGroupItem value={option.id} id={option.id} />
                                        </div>
                                    </Label>
                                ))}
                            </div>
                        </RadioGroup>
                    <div className="flex flex-col-reverse sm:flex-row sm:justify-between items-center gap-4 mt-6 animate-step-item" style={{'--delay': '700ms'}}>
                        <Button variant="ghost" onClick={() => goToStep(selectedIntention === 'sexo' ? 'fantasy' : 'intention')} className="w-full sm:w-auto">Voltar</Button>
                        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                            {userBalance > 0 && canUseBalance && (
                                <Button onClick={() => handlePricingConfirm(true)} disabled={!selectedPricingId || isSending} variant="outline" className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10 transition-transform active:scale-95">
                                    <Wallet className="mr-2 h-4 w-4" />
                                    Usar Saldo (R$ {userBalance.toFixed(2).replace('.',',')})
                                </Button>
                            )}
                            <Button onClick={() => handlePricingConfirm(false)} disabled={!selectedPricingId || isSending} variant="accent" className="w-full sm:w-auto transition-transform active:scale-95">
                                {isSending ? 'Aguardando...' : 'Confirmar e Pagar'}
                            </Button>
                        </div>
                    </div>
                    </CardContent>
                </Card>
            );
        default:
          return null;
    }
  }

  return (
    <main className="flex-1 animate-fadeIn">
      {currentStep === 'details' ? (
        <>
            <div className="fixed top-4 left-4 z-20">
                <Button onClick={() => router.back()} size="icon" variant="secondary" className="rounded-full bg-background/50 hover:bg-background/80 backdrop-blur-sm transition-transform active:scale-95">
                    <ArrowLeft className="h-5 w-5" />
                </Button>
            </div>
             <Dialog>
                <DialogTrigger asChild>
                    <div className="relative w-full h-[60vh] md:h-[70vh]">
                        <Carousel className="w-full h-full">
                            <CarouselContent>
                                {selectedProfile.photos.map((photo, index) => (
                                    <CarouselItem key={index}>
                                        <div className="relative w-full h-[60vh] md:h-[70vh]">
                                            <Image
                                                src={photo}
                                                alt={`${selectedProfile.name} - foto ${index + 1}`}
                                                fill
                                                className="object-cover animate-fadeIn"
                                                data-ai-hint="woman portrait"
                                                priority={index === 0}
                                            />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                             {selectedProfile.photos.length > 1 && (
                                <>
                                    <CarouselPrevious className="left-4" />
                                    <CarouselNext className="right-4" />
                                </>
                             )}
                        </Carousel>
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent z-10" />
                    </div>
                </DialogTrigger>
                <DialogContent className="p-0 border-none bg-transparent shadow-none max-w-4xl h-auto">
                    <Carousel className="w-full h-full">
                         <CarouselContent>
                            {selectedProfile.photos.map((photo, index) => (
                                <CarouselItem key={index}>
                                     <Image
                                        src={photo}
                                        alt={`${selectedProfile.name} - foto ${index + 1}`}
                                        width={800}
                                        height={1200}
                                        className="object-contain rounded-lg w-full h-full"
                                        data-ai-hint="woman portrait"
                                    />
                                </CarouselItem>
                            ))}
                         </CarouselContent>
                          {selectedProfile.photos.length > 1 && (
                            <>
                                <CarouselPrevious className="left-4 text-white bg-black/50 hover:bg-black/80 hover:text-white" />
                                <CarouselNext className="right-4 text-white bg-black/50 hover:bg-black/80 hover:text-white" />
                            </>
                         )}
                    </Carousel>
                     <DialogClose className="absolute right-2 top-2 rounded-full p-2 bg-black/70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary data-[state=open]:text-muted-foreground z-50">
                        <X className="h-6 w-6 text-white" />
                        <span className="sr-only">Close</span>
                    </DialogClose>
                </DialogContent>
            </Dialog>
            <div className="p-4 sm:p-6 relative -mt-20 sm:-mt-32 z-10 max-w-4xl mx-auto w-full space-y-6 pb-28 md:pb-16">
                <Card className="bg-secondary/80 backdrop-blur-sm border-white/10 animate-card-in" style={{ '--delay': '100ms' } as React.CSSProperties}>
                    <CardContent className="p-6">
                         <div className="flex flex-col sm:flex-row flex-wrap justify-between items-start gap-4">
                            <div className="flex-1">
                                <div className="flex items-center flex-wrap gap-x-3 gap-y-1">
                                     <h1 className="text-3xl sm:text-4xl font-bold whitespace-nowrap">{selectedProfile.name}, {selectedProfile.age}</h1>
                                      {selectedProfile.isHot && <Flame className="h-7 w-7 text-red-500 animate-pulseFlame" style={{ animationDuration: '3s' }} />}
                                     <Badge className="bg-green-500/20 text-green-300 border-green-500/50 hover:bg-green-500/30">
                                        <ShieldCheck className="h-4 w-4 mr-1.5" />
                                        Verificada
                                     </Badge>
                                </div>
                                <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    A {selectedProfile.distance} km de distância
                                </div>
                                {viewCount !== null && (
                                  <div className="flex items-center gap-2 mt-2 text-amber-400 font-semibold animate-pulse">
                                      <Eye className="h-4 w-4" />
                                      {viewCount} pessoas viram este perfil hoje
                                  </div>
                                )}
                            </div>
                            {selectedProfile.isOnline && (
                                <div className="flex-shrink-0 flex items-center gap-2 bg-background/80 backdrop-blur-sm text-foreground py-1 px-3 rounded-full text-sm font-semibold border border-green-500/50">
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

                {/* Specialties */}
                <Card className="bg-secondary/80 backdrop-blur-sm border-white/10 animate-card-in" style={{ '--delay': '200ms' } as React.CSSProperties}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Star className="text-accent" /> Especialidades</CardTitle>
                        <CardDescription>Tipos de encontros e o que eu ofereço.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {selectedProfile.specialties.map(item => (
                                <Badge key={item} variant="outline" className="text-base py-1 px-3 bg-accent/10 border-accent/50 text-accent-foreground">{item}</Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>
                
                 {/* Likes and Dislikes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-secondary/80 backdrop-blur-sm border-white/10 animate-card-in" style={{ '--delay': '300ms' } as React.CSSProperties}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-green-400"><ThumbsUp /> O que eu gosto</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {selectedProfile.likes.map(item => (
                                    <li key={item} className="flex items-center gap-2 text-muted-foreground">
                                        <CheckCircle className="h-4 w-4 text-green-400" /> {item}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                     <Card className="bg-secondary/80 backdrop-blur-sm border-white/10 animate-card-in" style={{ '--delay': '400ms' } as React.CSSProperties}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-destructive"><ThumbsDown /> O que eu não gosto</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {selectedProfile.dislikes.map(item => (
                                    <li key={item} className="flex items-center gap-2 text-muted-foreground">
                                        <CheckCircle className="h-4 w-4 text-destructive" /> {item}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>

                 {/* Reviews */}
                <Card className="bg-secondary/80 backdrop-blur-sm border-white/10 animate-card-in" style={{ '--delay': '500ms' } as React.CSSProperties}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><MessageSquare className="text-accent" /> Depoimentos</CardTitle>
                        <CardDescription>O que dizem sobre meus encontros.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {selectedProfile.reviews.map((review, index) => (
                            <blockquote key={index} className="p-4 rounded-md bg-background/50 border-l-4 border-accent">
                                <p className="italic">"{review.text}"</p>
                                <footer className="mt-2 text-right text-sm font-semibold text-muted-foreground">- {review.author}</footer>
                            </blockquote>
                        ))}
                    </CardContent>
                </Card>

                 {/* FAQ */}
                <Card className="bg-secondary/80 backdrop-blur-sm border-white/10 animate-card-in" style={{ '--delay': '600ms' } as React.CSSProperties}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><HelpCircle className="text-accent" /> Perguntas Frequentes</CardTitle>
                        <CardDescription>Tire suas últimas dúvidas antes de marcar.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Accordion type="single" collapsible className="w-full">
                            {selectedProfile.faq.map((item, index) => (
                                <AccordionItem key={index} value={`item-${index}`}>
                                    <AccordionTrigger>{item.question}</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                       {item.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </CardContent>
                </Card>
            </div>
             <div className="fixed bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-background via-background/80 to-transparent p-4 pb-6 md:pb-4">
                <div className="flex justify-center max-w-md mx-auto">
                    <Button onClick={handleScheduleClick} size="lg" className="w-full animate-pulse-accent bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base py-6 px-8 rounded-full shadow-lg shadow-accent/20 transition-transform duration-300 active:scale-95">
                        <CalendarIcon className="mr-2 h-5 w-5" />
                        Agendar Encontro com {selectedProfile.name}
                    </Button>
                </div>
            </div>
        </>
      ) : (
        <div className="p-4 sm:p-6 lg:p-8 animate-fadeIn">
          {renderContent()}
        </div>
      )}
    </main>
  );
}
