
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
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card } from '@/components/ui/card';

interface OnboardingTourProps {
  onComplete: () => void;
}

const steps = [
  {
    icon: Flame,
    title: 'Cansado de Conversa Fiada?',
    description: 'Você passa horas em outros apps, trocando mensagens que não levam a lugar nenhum. Seu tempo é valioso demais para isso.',
    type: 'info',
  },
  {
    icon: ShieldCheck,
    title: 'Imagine um Catálogo de Elite',
    description: 'Aqui, cada perfil é 100% verificado. Zero fakes, zero perda de tempo. Apenas mulheres reais e interessantes, prontas para um encontro de alto nível.',
    type: 'info_with_cards',
  },
  {
    icon: CalendarCheck,
    title: 'O Poder de Escolher e Acontecer',
    description: 'Este é o seu clube privado. Aponte para qualquer perfil, escolha a data, o horário e confirme. O encontro não é uma possibilidade, é uma certeza. Simples, direto e garantido.',
    type: 'info',
  },
  {
    icon: User,
    title: 'Primeiro, Como as Modelos te Chamarão?',
    description: 'Seu nome é a chave para o clube. Escolha o nome pelo qual você quer ser conhecido nesta experiência exclusiva.',
    type: 'input',
    field: 'name', 
  },
  {
    icon: Cake,
    title: 'Qual a sua Idade?',
    description: 'A idade garante a compatibilidade e a segurança de todos os membros do nosso clube.',
    type: 'input',
    field: 'age',
    inputType: 'number',
  },
   {
    icon: MapPin,
    title: 'Onde Você Quer Encontrar?',
    description: 'Sua cidade nos permite apresentar os perfis mais próximos e relevantes para você assumir o controle.',
    type: 'combobox',
    field: 'city',
  },
   {
    icon: Flame,
    title: 'Tudo Pronto. A Experiência Começa Agora.',
    description: 'Seu perfil foi criado. Prepare-se para descobrir um novo universo de possibilidades onde você está no comando.',
    type: 'info',
  }
];

const PreviewCard = ({ imageSrc, name, age, className }: { imageSrc: string, name: string, age: number, className?: string }) => {
    return (
        <Card className={cn("relative w-40 h-52 md:w-48 md:h-64 rounded-xl overflow-hidden shadow-2xl transform-gpu", className)}>
            <Image src={imageSrc} alt={name} layout="fill" objectFit="cover" />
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
            <div className={cn("p-4 rounded-full border-4 border-primary/20 bg-secondary/50 animate-icon-in", step.type === 'info_with_cards' && 'hidden')}>
                <StepIcon className="h-12 w-12 text-primary" />
            </div>
            <h2 className={cn("text-4xl md:text-5xl font-bold font-headline mt-6 mb-4 animate-title-in", step.type === 'info_with_cards' && 'lg:hidden')}>{steps[currentStep].title}</h2>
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
