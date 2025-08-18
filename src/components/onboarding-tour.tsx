
'use client';

import { useState } from 'react';
import { Dialog, DialogTitle, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Flame, ShieldCheck, CalendarCheck, User, Cake, MapPin, ArrowRight, ArrowLeft } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/lib/firebase';
import { ref, update } from "firebase/database";
import { useToast } from '@/hooks/use-toast';
import { Combobox } from '@/components/ui/combobox';
import { cities } from '@/lib/cities';

interface OnboardingTourProps {
  onComplete: () => void;
}

const steps = [
  {
    icon: Flame,
    title: 'Chega de Enrolação',
    description: 'Sabemos que seu tempo é valioso. O Só Do Job foi criado para ir direto ao ponto: agendar encontros reais com acompanhantes de alto nível, sem conversas intermináveis.',
    type: 'info',
  },
  {
    icon: ShieldCheck,
    title: 'Perfis Verificados, Zero Dor de Cabeça',
    description: 'Sua segurança é nossa prioridade. Todas as modelos da plataforma passam por um rigoroso processo de verificação para garantir que você está se conectando com pessoas reais e comprometidas.',
    type: 'info',
  },
  {
    icon: CalendarCheck,
    title: 'Agendamento em Poucos Cliques',
    description: 'Navegue pelos perfis, escolha a data, a duração e o local. Nosso sistema de agendamento e assistente de conversas cuidam de tudo para você. Simples e garantido.',
    type: 'info',
  },
  {
    icon: User,
    title: 'Como podemos te chamar?',
    description: 'Seu nome será exibido em seu perfil. Você poderá alterá-lo depois se quiser.',
    type: 'input',
    field: 'name',
  },
  {
    icon: Cake,
    title: 'Qual a sua idade?',
    description: 'Usamos sua idade para encontrar os melhores matches para você.',
    type: 'input',
    field: 'age',
    inputType: 'number',
  },
   {
    icon: MapPin,
    title: 'Onde você mora?',
    description: 'Saber sua cidade nos ajuda a mostrar os perfis mais próximos de você.',
    type: 'combobox',
    field: 'city',
  },
   {
    icon: Flame,
    title: 'Tudo pronto!',
    description: 'Seu perfil básico está criado. Agora é hora de explorar e encontrar a companhia perfeita.',
    type: 'info',
  }
];

export function OnboardingTour({ onComplete }: OnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isOpen, setIsOpen] = useState(true);
  const [animationDirection, setAnimationDirection] = useState<'forward' | 'backward'>('forward');
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [profileData, setProfileData] = useState({
      name: user?.displayName || '',
      age: '',
      city: ''
  });

  const handleInputChange = (field: 'name' | 'age' | 'city', value: string) => {
    setProfileData(prev => ({...prev, [field]: value}));
  };

  const saveProfileData = async (field: 'name' | 'age' | 'city') => {
    if (user && profileData[field]) {
        try {
            const userRef = ref(db, `users/${user.uid}`);
            await update(userRef, { [field]: profileData[field] });
        } catch (error) {
            toast({
                title: "Erro ao salvar",
                description: "Não foi possível salvar seu perfil. Tente novamente.",
                variant: "destructive"
            });
            return false;
        }
    }
    return true;
  };


  const handleNext = async () => {
    const step = steps[currentStep];
    if (step.type === 'input' || step.type === 'combobox') {
        const field = step.field as 'name' | 'age' | 'city';
        if (!profileData[field]) {
            toast({ title: "Campo obrigatório", description: "Por favor, preencha a informação solicitada.", variant: "destructive" });
            return;
        }
        const success = await saveProfileData(field);
        if (!success) return;
    }


    if (currentStep < steps.length - 1) {
      setAnimationDirection('forward');
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setAnimationDirection('backward');
      setCurrentStep(currentStep - 1);
    }
  };
  
  const handleComplete = () => {
    setIsOpen(false);
    // The onComplete callback is called when the dialog's onOpenChange is triggered by the closing animation finishing
  };
  
  const animationKey = `${currentStep}-${animationDirection}`;
  const StepIcon = steps[currentStep].icon;
  const step = steps[currentStep];

  const renderDescription = () => {
    const field = step.field as 'name' | 'age' | 'city';
    
    if (step.type === 'input') {
        return (
            <>
                <p className="max-w-xl text-lg md:text-xl text-primary-foreground/80 animate-desc-in">{step.description}</p>
                <Input
                    type={step.inputType || 'text'}
                    id={field}
                    value={profileData[field]}
                    onChange={(e) => handleInputChange(field, e.target.value)}
                    placeholder={field === 'name' ? 'Digite seu nome...' : 'Digite sua idade...'}
                    className="mt-6 max-w-sm bg-background/20 border-white/30 text-white placeholder:text-white/60 text-center text-lg h-12 animate-step-item"
                    style={{'--delay': '400ms'} as React.CSSProperties}
                    onKeyDown={(e) => {if(e.key === 'Enter') {e.preventDefault(); handleNext();}}}
                />
            </>
        )
    }
     if (step.type === 'combobox') {
        return (
             <>
                <p className="max-w-xl text-lg md:text-xl text-primary-foreground/80 animate-desc-in">{step.description}</p>
                <Combobox
                    items={cities}
                    value={profileData.city}
                    onChange={(value) => handleInputChange('city', value)}
                    placeholder="Selecione sua cidade"
                    className="mt-6 max-w-sm w-full animate-step-item"
                    style={{'--delay': '400ms'} as React.CSSProperties}
                 />
            </>
        )
    }
    return <div className="max-w-xl text-lg md:text-xl text-primary-foreground/80 animate-desc-in">{step.description}</div>;
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onComplete()}>
      <DialogContent 
        className="w-screen h-screen max-w-full bg-primary text-primary-foreground p-8 sm:p-12 border-none flex flex-col justify-between animate-dialog-in"
        hideCloseButton={true}
      >
        <div className="flex-1 flex flex-col items-center justify-center text-center overflow-hidden">
          <div key={animationKey} className={cn(
              "flex flex-col items-center justify-center",
               animationDirection === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'
          )}>
            <div className="p-5 rounded-full border-4 border-background/20 bg-primary-foreground/10 animate-icon-in">
                <StepIcon className="h-16 w-16 text-white" />
            </div>
            <DialogTitle className="text-4xl md:text-5xl font-bold font-headline mt-6 !mb-4 animate-title-in">{steps[currentStep].title}</DialogTitle>
            {renderDescription()}
          </div>
        </div>

        <div className="flex flex-col gap-4 animate-fadeIn" style={{ animationDelay: '500ms'}}>
            <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2 bg-background/20 [&>div]:bg-accent" />
            <div className="flex justify-between items-center h-12">
                <div>
                  {currentStep > 0 && currentStep < steps.length -1 && (
                  <Button variant="ghost" onClick={handleBack} className="text-white hover:bg-white/10 hover:text-white">
                      <ArrowLeft className="mr-2 h-5 w-5" />
                      Voltar
                  </Button>
                  )}
                </div>
                <Button onClick={handleNext} className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base px-8 py-6 rounded-full shadow-lg shadow-accent/20">
                  {currentStep === steps.length - 1 ? 'Vamos Começar!' : 'Avançar'}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
