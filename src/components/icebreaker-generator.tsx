'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { generateIcebreaker } from '@/ai/flows/ai-icebreaker';
import { Wand2, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import type { Profile } from '@/lib/data';

interface IcebreakerGeneratorProps {
  profile: Profile | undefined;
}

export function IcebreakerGenerator({ profile }: IcebreakerGeneratorProps) {
    const [icebreaker, setIcebreaker] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const handleGenerate = async () => {
        if (!profile) return;
        
        setIsLoading(true);
        setIsOpen(true);
        const profileDetails = `Nome: ${profile.name}, Idade: ${profile.age}, Bio: "${profile.bio}", Interesses: ${profile.interests.join(', ')}`;
        
        try {
            const result = await generateIcebreaker({ profileDetails });
            setIcebreaker(result.openingLine);
        } catch (error) {
            console.error(error);
            setIcebreaker('Não foi possível gerar um quebra-gelo. Tente novamente.');
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <>
            <Button onClick={handleGenerate} disabled={isLoading || !profile} className="bg-accent hover:bg-accent/90 text-accent-foreground h-16 w-16 rounded-full shadow-lg">
                {isLoading ? <Loader2 className="h-6 w-6 animate-spin"/> : <Wand2 className="h-6 w-6" />}
                <span className="sr-only">Gerar Quebra-Gelo</span>
            </Button>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Sugestão de Quebra-Gelo</DialogTitle>
                        <DialogDescription>
                            Use esta sugestão para iniciar uma conversa interessante com {profile?.name}.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4">
                    {isLoading ? (
                        <div className="flex items-center justify-center h-24">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    ) : (
                        <p className="text-lg italic text-center p-4 rounded-md bg-secondary">
                           "{icebreaker}"
                        </p>
                    )}
                    </div>
                    <DialogFooter>
                        <Button onClick={() => setIsOpen(false)}>Fechar</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
