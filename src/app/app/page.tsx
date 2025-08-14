'use client';

import { useState } from 'react';
import { mockProfiles } from '@/lib/data';
import type { Profile } from '@/lib/data';
import { SwipeCard } from '@/components/swipe-card';
import { Button } from '@/components/ui/button';
import { X, Heart, RotateCcw } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<Profile[]>(mockProfiles);

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Descobrir</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {profiles.map((profile) => (
          <Card key={profile.id} className="group relative overflow-hidden rounded-lg cursor-pointer transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30">
            <Image
              src={profile.photos[0]}
              alt={profile.name}
              width={300}
              height={400}
              className="object-cover w-full h-full"
              data-ai-hint="woman portrait"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
            <div className="absolute bottom-0 left-0 p-3 text-white">
              <h3 className="font-bold text-lg">{profile.name}, {profile.age}</h3>
            </div>
          </Card>
        ))}
      </div>
    </main>
  );
}
