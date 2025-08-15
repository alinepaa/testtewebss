
'use client';

import { useState, useEffect } from 'react';
import { mockProfiles } from '@/lib/data';
import type { Profile } from '@/lib/data';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { MapPin, ShieldCheck, Lock } from 'lucide-react';
import { use } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { OnboardingTour } from '@/components/onboarding-tour';

export default function DiscoverPage() {
  const [profiles] = useState<Profile[]>(mockProfiles);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const router = useRouter();

   useEffect(() => {
    const onboardingShown = localStorage.getItem('onboardingShown');
    if (!onboardingShown) {
      setShowOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('onboardingShown', 'true');
    setShowOnboarding(false);
  };

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      {showOnboarding && <OnboardingTour onComplete={handleOnboardingComplete} />}
      <h1 className="text-3xl font-bold tracking-tight">Descobrir</h1>
        <div className="flex items-center gap-2 mt-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <p>Disponível na sua região</p>
        </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-6">
        {profiles.map((profile) => (
          <Card 
            key={profile.id} 
            className={cn(
                "group relative overflow-hidden rounded-lg cursor-pointer transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl",
                profile.isOnline ? 'shadow-primary/30' : 'shadow-black/30'
            )}
            onClick={() => router.push(`/app/profile/${profile.id}`)}
          >
            <Image
              src={profile.photos[0]}
              alt={profile.name}
              width={300}
              height={400}
              className="object-cover w-full h-full"
              data-ai-hint="woman portrait"
            />
             {profile.isOnline && (
                <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-background/80 backdrop-blur-sm text-foreground py-1 px-2 rounded-full text-xs font-semibold border border-green-500/50">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    Online
                </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
            <div className="absolute bottom-0 left-0 p-3 text-white w-full">
                <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg">{profile.name}, {profile.age}</h3>
                    <ShieldCheck className="h-5 w-5 text-green-400" />
                </div>
            </div>
          </Card>
        ))}
         <Card 
            className="group relative overflow-hidden rounded-lg cursor-pointer transform transition-transform duration-300 hover:scale-105 bg-secondary flex flex-col items-center justify-center p-4 text-center border-2 border-dashed border-accent/50 hover:border-accent"
          >
            <Image
              src="https://i.imgpost.net/2025/08/14/CSrMT.png"
              alt="Mulher desfocada"
              width={300}
              height={400}
              className="object-cover w-full h-full absolute inset-0 filter blur-md scale-110"
              data-ai-hint="woman portrait"
            />
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <div className="relative z-10 flex flex-col items-center justify-center text-white h-full">
                <div className="bg-accent/20 p-3 rounded-full mb-4 border border-accent">
                    <Lock className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-bold text-lg">Desbloqueie +100 Perfis</h3>
                <p className="text-sm text-muted-foreground mb-4">Acesso ilimitado e muito mais.</p>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg shadow-accent/20">
                    Por R$ 97,90
                </Button>
            </div>
          </Card>
      </div>
    </main>
  );
}
