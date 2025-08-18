
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Flame } from 'lucide-react';

function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50 animate-fadeOutSplash">
      <Flame className="text-primary h-48 w-48 animate-pulseFlame" />
    </div>
  );
}

export function LandingPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = 'auto';
    }, 2500); 
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 40%)' }}></div>
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <main className="text-center flex flex-col items-center gap-8 pt-16 sm:pt-24">
            <header className="flex flex-col items-center gap-2 animate-fadeIn" style={{animationDelay: '0.2s'}}>
                <Flame className="h-12 w-12 text-primary" />
                <h1 className="text-4xl font-bold font-headline">Só Do Job</h1>
            </header>
          <div className="animate-fadeIn" style={{animationDelay: '0.5s'}}>
            <h2 className="text-5xl md:text-7xl font-bold font-headline tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-primary via-accent to-red-400">
              Conexões de alto nível. <br /> Momentos inesquecíveis.
            </h2>
          </div>
          <p className="max-w-2xl text-lg text-muted-foreground animate-fadeIn" style={{animationDelay: '0.8s'}}>
            Otimize seu tempo. Conecte-se com perfis verificados para experiências memoráveis, com discrição e segurança. Agende encontros reais, sem conversas intermináveis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 animate-fadeIn" style={{animationDelay: '1.1s'}}>
            <Link href="/signup" passHref>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg shadow-accent/20 transition-transform duration-300 hover:scale-105">
                Criar Conta Gratuitamente
              </Button>
            </Link>
            <Link href="/login" passHref>
              <Button size="lg" variant="ghost" className="font-bold text-muted-foreground hover:text-foreground">
                Já tenho conta
              </Button>
            </Link>
          </div>
        </main>
      </div>
      <footer className="absolute bottom-8 text-muted-foreground text-sm animate-fadeIn" style={{animationDelay: '1.4s'}}>
        &copy; {new Date().getFullYear()} Só Do Job. Todos os direitos reservados.
      </footer>
    </div>
  );
}
