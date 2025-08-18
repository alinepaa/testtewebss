
'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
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
    title: 'Cansado de Conversa Fiada?',
    description: 'Você passa horas em outros apps, trocando mensagens que não levam a lugar nenhum. Sabemos que seu tempo é valioso demais para isso.',
    type: 'info', // Atenção (AIDA)
  },
  {
    icon: ShieldCheck,
    title: 'Aqui, a Conexão é Real e Verificada.',
    description: 'Imagine um lugar onde cada perfil é 100% verificado. Zero fakes, zero perda de tempo. Apenas mulheres reais, interessantes e prontas para um encontro de alto nível.',
    type: 'info', // Interesse (AIDA)
  },
  {
    icon: CalendarCheck,
    title: 'Agende Encontros, Não Bate-papos.',
    description: 'Nosso sistema foi desenhado para ir direto ao ponto. Escolha a companhia, a data, o local e confirme. Simples, discreto e garantido. O objetivo é o encontro, não a conversa interminável.',
    type: 'info', // Desejo (AIDA)
  },
  {
    icon: User,
    title: 'Para Começar, Como Podemos te Chamar?',
    description: 'Este nome será visto pelas modelos. Escolha um que represente você.',
    type: 'input',
    field: 'name', // Ação (AIDA) - Parte 1
  },
  {
    icon: Cake,
    title: 'Qual a sua Idade?',
    description: 'A idade nos ajuda a garantir a compatibilidade e a segurança da plataforma.',
    type: 'input',
    field: 'age',
    inputType: 'number', // Ação (AIDA) - Parte 2
  },
   {
    icon: MapPin,
    title: 'Onde Você Está?',
    description: 'Saber sua cidade é crucial para mostrar os perfis mais próximos e relevantes para você.',
    type: 'combobox',
    field: 'city', // Ação (AIDA) - Parte 3
  },
   {
    icon: Flame,
    title: 'Tudo Pronto. A Experiência Começa Agora.',
    description: 'Seu perfil foi criado. Prepare-se para descobrir um novo universo de possibilidades.',
    type: 'info', // Confirmação da Ação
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
                <p className="max-w-xl text-lg md:text-xl text-muted-foreground animate-desc-in">{step.description}</p>
                <Input
                    type={step.inputType || 'text'}
                    id={field}
                    value={profileData[field]}
                    onChange={(e) => handleInputChange(field, e.target.value)}
                    placeholder={field === 'name' ? 'Digite seu nome...' : 'Digite sua idade...'}
                    className="mt-6 max-w-sm bg-secondary/80 border-white/20 text-foreground placeholder:text-muted-foreground text-center text-lg h-12 animate-step-item"
                    style={{'--delay': '400ms'} as React.CSSProperties}
                    onKeyDown={(e) => {if(e.key === 'Enter') {e.preventDefault(); handleNext();}}}
                />
            </>
        )
    }
     if (step.type === 'combobox') {
        return (
             <>
                <p className="max-w-xl text-lg md:text-xl text-muted-foreground animate-desc-in">{step.description}</p>
                <Combobox
                    items={cities}
                    value={profileData.city}
                    onChange={(value) => handleInputChange('city', value)}
                    placeholder="Selecione sua cidade"
                    className="mt-6 max-w-sm w-full animate-step-item bg-secondary/80 border-white/20 text-foreground placeholder:text-muted-foreground hover:bg-secondary/90 hover:text-foreground"
                    style={{'--delay': '400ms'} as React.CSSProperties}
                 />
            </>
        )
    }
    return <div className="max-w-xl text-lg md:text-xl text-muted-foreground animate-desc-in">{step.description}</div>;
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onComplete()}>
      <DialogContent 
        className="w-screen h-screen max-w-full bg-background text-foreground p-8 sm:p-12 border-none flex flex-col justify-between animate-dialog-in"
        hideCloseButton={true}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Onboarding</DialogTitle>
          <DialogDescription>Um tour para te guiar nos primeiros passos.</DialogDescription>
        </DialogHeader>
        <header className="relative z-10 flex items-center justify-center">
            <Flame className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline ml-2">Só Do Job</h1>
        </header>

        <div className="relative flex-1 flex flex-col items-center justify-center text-center overflow-hidden z-10">
          <div key={animationKey} className={cn(
              "flex flex-col items-center justify-center",
               animationDirection === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'
          )}>
            <div className="p-4 rounded-full border-4 border-primary/20 bg-secondary/50 animate-icon-in">
                <StepIcon className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-headline mt-6 mb-4 animate-title-in">{steps[currentStep].title}</h2>
            {renderDescription()}
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-4 animate-fadeIn" style={{ animationDelay: '500ms'}}>
            <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2 bg-secondary/50 [&>div]:bg-accent" />
            <div className="flex justify-between items-center h-12">
                <div>
                  {currentStep > 0 && currentStep < steps.length -1 && (
                  <Button variant="ghost" onClick={handleBack} className="hover:bg-white/10">
                      <ArrowLeft className="mr-2 h-5 w-5" />
                      Voltar
                  </Button>
                  )}
                </div>
                 <Button onClick={handleNext} className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base px-8 py-6 rounded-full shadow-lg shadow-accent/20">
                  {currentStep === steps.length - 1 ? 'Explorar Perfis' : 'Continuar'}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
