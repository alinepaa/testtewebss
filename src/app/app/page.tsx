'use client';

import { useState } from 'react';
import { mockProfiles } from '@/lib/data';
import type { Profile } from '@/lib/data';
import { SwipeCard } from '@/components/swipe-card';
import { Button } from '@/components/ui/button';
import { X, Heart, RotateCcw } from 'lucide-react';
import { IcebreakerGenerator } from '@/components/icebreaker-generator';

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<Profile[]>(mockProfiles);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleAction = () => {
    setCurrentIndex(prevIndex => prevIndex + 1);
  };

  const handleReset = () => {
    setCurrentIndex(0);
  }

  const currentProfile = profiles[currentIndex];

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 bg-background h-screen">
      <div className="w-full max-w-sm flex-1 flex flex-col items-center justify-center relative">
        {currentProfile ? (
            <div className="relative">
                <SwipeCard profile={currentProfile} />
            </div>
        ) : (
          <div className="text-center p-8 rounded-lg bg-card">
            <h2 className="text-2xl font-bold">Você viu todos os perfis!</h2>
            <p className="text-muted-foreground mt-2">Volte mais tarde para ver novas pessoas na sua área.</p>
            <Button onClick={handleReset} className="mt-4 bg-primary hover:bg-primary/90">
              <RotateCcw className="mr-2 h-4 w-4" />
              Ver novamente
            </Button>
          </div>
        )}
      </div>

      {currentProfile && (
        <div className="flex items-center justify-center gap-4 md:gap-8 py-6">
          <Button variant="outline" size="icon" className="h-20 w-20 rounded-full border-4 border-primary text-primary hover:bg-primary/10 hover:text-primary" onClick={handleAction}>
            <X className="h-10 w-10" />
          </Button>
          <IcebreakerGenerator profile={currentProfile} />
          <Button variant="outline" size="icon" className="h-20 w-20 rounded-full border-4 border-green-500 text-green-500 hover:bg-green-500/10 hover:text-green-500" onClick={handleAction}>
            <Heart className="h-8 w-8 fill-current" />
          </Button>
        </div>
      )}
    </main>
  );
}
