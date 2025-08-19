
'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Flame, ShieldCheck, CalendarCheck, User, Cake, MapPin, ArrowRight, ArrowLeft, MousePointerClick } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/lib/firebase';
import { ref, update } from "firebase/database";
import { useToast } from '@/hooks/use-toast';
import { Combobox } from '@/components/ui/combobox';
import { cities } from '@/lib/cities';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card } from '@/components/ui/card';

interface OnboardingTourProps {
  onComplete: () => void;
}

const steps = [
  {
    icon: Flame,
    title: 'Quer sair com mulheres incríveis?',
    description: 'Imagine escolher a companhia ideal na sua região, seja para um jantar, assistir a um filme ou para uma noite especial, com a certeza de que o encontro vai acontecer. Aqui, você tem o poder de escolher.',
    type: 'info',
  },
  {
    icon: ShieldCheck,
    title: 'Um Catálogo de Elite à sua Disposição',
    description: 'Navegue por perfis de mulheres incríveis que estão realmente disponíveis para um encontro. A escolha está em suas mãos.',
    type: 'info_with_cards',
  },
   {
    icon: MousePointerClick,
    title: 'Como Funciona?',
    description: 'É simples e direto. Siga estes 3 passos para marcar seu encontro:',
    tutorial: [
        { step: "1. Escolha o Perfil", description: "Explore e encontre a companhia ideal para a ocasião." },
        { step: "2. Defina o Encontro", description: "Selecione data, hora e os detalhes da sua preferência." },
        { step: "3. Confirme e Converse", description: "Após a confirmação, um chat é aberto para acertar os detalhes finais." }
    ],
    type: 'tutorial',
  },
  {
    icon: User,
    title: 'Como Podemos te Chamar?',
    description: 'Para começar, precisamos do seu nome. Ele será usado para te identificar nos agendamentos.',
    type: 'input',
    field: 'name', 
  },
  {
    icon: Cake,
    title: 'Qual a sua Idade?',
    description: 'Sua idade nos ajuda a garantir a segurança e a compatibilidade entre os membros da nossa comunidade.',
    type: 'input',
    field: 'age',
    inputType: 'number',
  },
   {
    icon: MapPin,
    title: 'Onde Você Está?',
    description: 'Sua cidade nos permite mostrar os perfis mais próximos e relevantes para você.',
    type: 'combobox',
    field: 'city',
  },
   {
    icon: Flame,
    title: 'Tudo Pronto. Assuma o Controle.',
    description: 'Seu perfil foi criado. Agora você tem o poder de escolher, agendar e acontecer. Explore os perfis e marque seu primeiro encontro.',
    type: 'info',
  }
];

const PreviewCard = ({ imageSrc, name, age, className }: { imageSrc: string, name: string, age: number, className?: string }) => {
    return (
        <Card className={cn("relative w-40 h-52 md:w-48 md:h-64 rounded-xl overflow-hidden shadow-2xl transform-gpu", className)}>
            <Image src={imageSrc} alt={name} layout="fill" objectFit="cover" data-ai-hint="woman portrait" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 p-3 text-white">
                <h3 className="font-bold text-lg">{name}, {age}</h3>
            </div>
        </Card>
    )
}

export function OnboardingTour({ onComplete }: OnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isOpen, setIsOpen] = useState(true);
  const [animationDirection, setAnimationDirection] = useState<'forward' | 'backward'>('forward');
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  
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

  const handleComplete = () => {
    router.replace('/app', { scroll: false }); 
    onComplete();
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
  
  const animationKey = `${currentStep}-${animationDirection}`;
  const StepIcon = steps[currentStep].icon;
  const step = steps[currentStep];

  const renderContent = () => {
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
                    className="mt-6 max-w-sm w-full animate-step-item"
                    buttonClassName="text-center text-lg h-12 bg-secondary/80 border-white/20 text-foreground placeholder:text-muted-foreground hover:bg-secondary/90 hover:text-foreground"
                    style={{'--delay': '400ms'} as React.CSSProperties}
                    onKeyDown={(e) => {if(e.key === 'Enter') {e.preventDefault(); handleNext();}}}
                 />
            </>
        )
    }
    if (step.type === 'info_with_cards') {
        return (
            <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12 w-full justify-center">
                <div className="relative flex-shrink-0 flex items-center justify-center w-64 h-64 md:w-80 md:h-72 -space-x-16">
                    <PreviewCard imageSrc="https://i.imgpost.net/2025/08/18/CczOt.png" name="Julia" age={24} className="z-10 -rotate-12 animate-card-float-in-left" />
                    <PreviewCard imageSrc="https://i.imgpost.net/2025/08/18/Cczkk.png" name="Sofia" age={22} className="rotate-12 animate-card-float-in-right" />
                </div>
                 <p className="max-w-md text-lg md:text-xl text-muted-foreground animate-desc-in text-center lg:text-left">{step.description}</p>
            </div>
        )
    }
     if (step.type === 'tutorial') {
        return (
            <>
                <p className="max-w-xl text-lg md:text-xl text-muted-foreground animate-desc-in">{step.description}</p>
                <div className="mt-6 space-y-4 max-w-md w-full">
                    {step.tutorial?.map((item, index) => (
                        <div 
                            key={item.step}
                            className="text-left p-4 rounded-lg bg-secondary/80 border border-white/20 animate-step-item"
                            style={{'--delay': `${400 + index * 100}ms`} as React.CSSProperties}
                        >
                            <h3 className="font-bold text-accent">{item.step}</h3>
                            <p className="text-muted-foreground text-sm">{item.description}</p>
                        </div>
                    ))}
                </div>
            </>
        )
    }
    return <div className="max-w-xl text-lg md:text-xl text-muted-foreground animate-desc-in">{step.description}</div>;
  };

  return (
    <Dialog open={isOpen}>
      <DialogContent 
        className="w-screen h-screen max-w-full bg-background text-foreground p-8 sm:p-12 border-none flex flex-col justify-between animate-dialog-in"
        hideCloseButton={true}
      >
        <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 40%)' }}></div>
        <DialogHeader className="relative z-10">
          <DialogTitle className="sr-only">Bem-vindo ao Só Do Job</DialogTitle>
          <DialogDescription className="sr-only">Um tour para te guiar nos primeiros passos.</DialogDescription>
          <div className="flex items-center justify-center">
              <Flame className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold font-headline ml-2">Só Do Job</h1>
          </div>
        </DialogHeader>

        <div className="relative flex-1 flex flex-col items-center justify-center text-center overflow-hidden z-10">
          <div key={animationKey} className={cn(
              "flex flex-col items-center justify-center w-full",
               animationDirection === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'
          )}>
            <div className={cn("p-4 rounded-full border-4 border-primary/20 bg-secondary/50 animate-icon-in", (step.type === 'info_with_cards' || step.type === 'tutorial') && 'hidden lg:block')}>
                <StepIcon className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-headline mt-6 mb-4 animate-title-in">{steps[currentStep].title}</h2>
            <div className="flex flex-col items-center w-full">
              {renderContent()}
            </div>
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
