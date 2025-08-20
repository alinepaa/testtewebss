
'use client';

import { AuthLayout } from '@/components/auth-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function AgeGatePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [age, setAge] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const ageNumber = parseInt(age, 10);
    if (isNaN(ageNumber) || ageNumber < 18) {
      toast({
        title: "Acesso restrito",
        description: "Você precisa ter mais de 18 anos para continuar.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    // In a real scenario, you'd save this to a state or cookie
    // For now, we just navigate to the onboarding flow
    router.push('/app?onboarding=true');
  };

  return (
    <AuthLayout
      title="Qual a sua idade?"
      description="Precisamos confirmar que você tem mais de 18 anos para continuar."
      footerLink="/"
      footerText="Voltar ao início"
    >
      <form className="grid gap-4" onSubmit={handleContinue}>
        <div className="grid gap-2 text-center">
          <Label htmlFor="age" className="sr-only">Idade</Label>
          <Input 
            id="age" 
            type="number" 
            placeholder="Sua idade" 
            required 
            className="bg-secondary text-center h-14 text-2xl"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
        <Button type="submit" className="w-full bg-primary hover:bg-primary/90 mt-2 font-bold h-12" disabled={loading}>
          {loading ? 'Verificando...' : 'Continuar'}
        </Button>
      </form>
    </AuthLayout>
  );
}
