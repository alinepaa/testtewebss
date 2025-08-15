
'use client';

import { useState } from 'react';
import { Dialog, DialogTitle, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Flame, ShieldCheck, CalendarCheck, CreditCard, MessageCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface OnboardingTourProps {
  onComplete: () => void;
}

const steps = [
  {
    icon: Flame,
    title: 'Bem-vindo ao Só Do Job!',
    description: 'Aqui você encontra a companhia perfeita para momentos inesquecíveis. Explore perfis e conecte-se com pessoas incríveis.',
  },
  {
    icon: ShieldCheck,
    title: 'Segurança e Confiança',
    description: 'Todas as modelos são verificadas. Garantimos encontros reais e seguros, para que sua única preocupação seja aproveitar o momento.',
  },
  {
    icon: CalendarCheck,
    title: 'Encontro 100% Garantido',
    description: (
        <ul className="space-y-4 text-primary-foreground/80 text-left w-full mt-4 text-base">
            <li className="flex items-start gap-4 animate-step-item" style={{'--delay': '400ms'} as React.CSSProperties}>
                <div className="p-2 bg-background/20 rounded-full"><CalendarCheck className="h-6 w-6 text-white" /></div>
                <div>
                    <h4 className="font-bold text-white">1. Escolha a modelo e a data</h4>
                    <p>Navegue pelos perfis e selecione a data ideal para o seu encontro.</p>
                </div>
            </li>
            <li className="flex items-start gap-4 animate-step-item" style={{'--delay': '600ms'} as React.CSSProperties}>
                <div className="p-2 bg-background/20 rounded-full"><CreditCard className="h-6 w-6 text-white" /></div>
                <div>
                    <h4 className="font-bold text-white">2. Defina a duração</h4>
                    <p>Escolha por quanto tempo deseja a companhia e veja os valores.</p>
                </div>
            </li>
            <li className="flex items-start gap-4 animate-step-item" style={{'--delay': '800ms'} as React.CSSProperties}>
                <div className="p-2 bg-background/20 rounded-full"><MessageCircle className="h-6 w-6 text-white" /></div>
                <div>
                    <h4 className="font-bold text-white">3. Comece a conversa</h4>
                    <p>Use nosso assistente para combinar os detalhes e confirmar tudo. Seu encontro é 100% garantido!</p>
                </div>
            </li>
        </ul>
    ),
  },
];

export function OnboardingTour({ onComplete }: OnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isOpen, setIsOpen] = useState(true);
  const [animationDirection, setAnimationDirection] = useState<'forward' | 'backward'>('forward');

  const handleNext = () => {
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
  
  // This is a trick to re-trigger animations when the step changes
  const animationKey = `${currentStep}-${animationDirection}`;
  const StepIcon = steps[currentStep].icon;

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
            <div className="p-5 rounded-full border-4 border-background/20 animate-icon-in">
                <StepIcon className="h-16 w-16 text-white" />
            </div>
            <DialogTitle className="text-4xl md:text-5xl font-bold font-headline mt-6 !mb-4 animate-title-in">{steps[currentStep].title}</DialogTitle>
            <div className="max-w-xl text-lg md:text-xl text-primary-foreground/80 animate-desc-in">
                {steps[currentStep].description}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 animate-fadeIn" style={{ animationDelay: '500ms'}}>
            <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2 bg-background/20 [&>div]:bg-white" />
            <div className="flex justify-between items-center h-12">
                <div>
                  {currentStep > 0 && (
                  <Button variant="ghost" onClick={handleBack} className="text-white hover:bg-white/10 hover:text-white">
                      <ArrowLeft className="mr-2 h-5 w-5" />
                      Voltar
                  </Button>
                  )}
                </div>
                <Button onClick={handleNext} className="bg-white text-primary hover:bg-white/90 font-bold text-base px-8 py-6 rounded-full shadow-lg">
                  {currentStep === steps.length - 1 ? 'Vamos Começar!' : 'Avançar'}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
