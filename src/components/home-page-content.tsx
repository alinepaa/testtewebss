
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Flame, CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export function HomePageContent() {
  const router = useRouter();
  
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-hidden">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col items-center justify-center">
        
        <main className="text-center flex flex-col items-center gap-8 py-16 sm:py-24">
            <header className="flex flex-col items-center gap-4 animate-fadeIn" style={{animationDelay: '0.2s'}}>
                <div className="relative w-32 h-32 rounded-full border-4 border-primary shadow-lg">
                    <Image 
                        src="https://i.imgpost.net/2025/08/20/CteWu.png"
                        alt="Isadora"
                        layout="fill"
                        objectFit="cover"
                        className="rounded-full"
                        data-ai-hint="woman model"
                    />
                </div>
                <h1 className="text-4xl font-bold font-headline">Quer sair com a Isadora?</h1>
            </header>
          <div className="animate-fadeIn" style={{animationDelay: '0.5s'}}>
            <h2 className="text-5xl md:text-6xl font-bold font-headline tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-primary via-accent to-red-400">
              Você pode agendar agora mesmo.
            </h2>
          </div>
          <div className="max-w-2xl text-lg text-muted-foreground animate-fadeIn space-y-4" style={{animationDelay: '0.8s'}}>
            <p>
                Chega de conversas intermináveis que não levam a lugar nenhum. Aqui, o encontro é **garantido**. 
            </p>
             <ul className="space-y-2 text-left w-full max-w-md mx-auto">
                <li className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-primary" />
                    <span>Escolha o dia e a hora que funcionam para você.</span>
                </li>
                <li className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-primary" />
                    <span>Defina o que vocês vão fazer: um jantar, uma festa ou algo mais íntimo.</span>
                </li>
                <li className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-primary" />
                    <span>Confirme e pronto. O encontro com a Isadora está marcado.</span>
                </li>
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 animate-fadeIn" style={{animationDelay: '1.1s'}}>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg shadow-accent/20 transition-transform duration-300 hover:scale-105 h-14 px-10 text-lg" onClick={() => router.push('/signup')}>
                Agendar com Isadora
            </Button>
          </div>
        </main>
      </div>
      <footer className="w-full text-center p-4 text-muted-foreground text-sm animate-fadeIn" style={{animationDelay: '1.4s'}}>
        &copy; {new Date().getFullYear()} Só Do Job. Todos os direitos reservados.
      </footer>
    </div>
  );
}
