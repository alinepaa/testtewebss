
'use client';

import { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Flame, ShieldCheck, CalendarCheck, CreditCard, MessageCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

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
    title: 'Como Funciona: O Agendamento',
    description: (
        <ul className="space-y-4 text-muted-foreground text-left w-full mt-4">
            <li className="flex items-start gap-3">
                <div className="p-2 bg-primary/20 rounded-full"><CalendarCheck className="h-5 w-5 text-primary" /></div>
                <div>
                    <h4 className="font-semibold text-foreground">1. Escolha a modelo e a data</h4>
                    <p>Navegue pelos perfis e selecione a data ideal para o seu encontro.</p>
                </div>
            </li>
            <li className="flex items-start gap-3">
                <div className="p-2 bg-primary/20 rounded-full"><CreditCard className="h-5 w-5 text-primary" /></div>
                <div>
                    <h4 className="font-semibold text-foreground">2. Defina a duração</h4>
                    <p>Escolha por quanto tempo deseja a companhia e veja os valores.</p>
                </div>
            </li>
            <li className="flex items-start gap-3">
                <div className="p-2 bg-primary/20 rounded-full"><MessageCircle className="h-5 w-5 text-primary" /></div>
                <div>
                    <h4 className="font-semibold text-foreground">3. Envie uma mensagem</h4>
                    <p>Dê o primeiro passo para o encontro e comece a conversa!</p>
                </div>
            </li>
        </ul>
    ),
  },
];

export function OnboardingTour({ onComplete }: OnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isOpen, setIsOpen] = useState(true);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const handleComplete = () => {
    setIsOpen(false);
    onComplete();
  };

  const StepIcon = steps[currentStep].icon;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleComplete()}>
      <DialogContent className="sm:max-w-md p-8 bg-secondary border-none shadow-2xl overflow-hidden">
        <div className="flex flex-col items-center justify-center text-center space-y-6 min-h-[350px]">
          <div key={currentStep} className="flex flex-col items-center justify-center space-y-4 animate-in fade-in-50 duration-500">
            <div className="bg-primary/10 p-4 rounded-full border-2 border-primary/20">
                <StepIcon className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-2xl font-bold font-headline">{steps[currentStep].title}</h2>
            {typeof steps[currentStep].description === 'string' ? (
                <p className="text-muted-foreground">{steps[currentStep].description}</p>
            ) : (
                steps[currentStep].description
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-6">
            <Progress value={((currentStep + 1) / steps.length) * 100} className="h-2" />
            <div className="flex justify-between items-center">
                {currentStep > 0 ? (
                <Button variant="ghost" onClick={handleBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar
                </Button>
                ) : <div />}
                <Button onClick={handleNext} className="bg-primary hover:bg-primary/90">
                {currentStep === steps.length - 1 ? 'Começar a Explorar' : 'Avançar'}
                <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
