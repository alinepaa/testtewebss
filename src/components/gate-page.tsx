
'use client';

import Image from 'next/image';
import { Button } from './ui/button';
import { useRouter } from 'next/navigation';

export function GatePage() {
    const router = useRouter();

    return (
        <div className="relative flex flex-col items-center justify-end min-h-screen bg-black text-white p-4 overflow-hidden">
            <Image
                src="https://i.imgpost.net/2025/08/20/CteWu.png"
                alt="Modelo de destaque"
                layout="fill"
                objectFit="cover"
                className="absolute inset-0 z-0 opacity-60 md:opacity-100"
                data-ai-hint="woman model"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />

            <div className="relative z-20 flex flex-col items-center text-center p-4 pb-12 animate-fadeIn" style={{ animationDelay: '0.5s' }}>
                <h1 className="text-4xl md:text-6xl font-bold font-headline">Isadora, 20 anos</h1>
                <p className="mt-2 text-lg text-muted-foreground max-w-xl">
                    A porta de entrada para um universo de encontros reais e inesquecíveis.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <Button 
                        size="lg"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/20 transition-transform duration-300 hover:scale-105 h-14 px-10 text-lg"
                        onClick={() => router.push('/home')}
                    >
                        Entrar no Universo Só Do Job
                    </Button>
                </div>
                 <p className="mt-8 text-xs text-muted-foreground/50">
                    Ao entrar, você confirma que tem mais de 18 anos e concorda com nossos Termos de Serviço.
                </p>
            </div>
        </div>
    )
}
