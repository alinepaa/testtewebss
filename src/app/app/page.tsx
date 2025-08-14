'use client';

import { useState, useEffect } from 'react';
import { mockProfiles } from '@/lib/data';
import type { Profile } from '@/lib/data';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { MapPin, ShieldCheck } from 'lucide-react';

export default function DiscoverPage() {
  const [profiles] = useState<Profile[]>(mockProfiles);
  const [location, setLocation] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetch('https://ipinfo.io/json?token=a85392d47e33a2')
      .then((res) => res.json())
      .then((data) => {
        if (data.city && data.region) {
          setLocation(`${data.city}, ${data.region}`);
        } else {
          setLocation('sua região');
        }
      })
      .catch(() => {
        setLocation('sua região');
      });
  }, []);

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight">Descobrir</h1>
      {location && (
        <div className="flex items-center gap-2 mt-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <p>Mostrando mulheres na região de: <span className="font-semibold text-foreground">{location}</span></p>
        </div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-6">
        {profiles.map((profile) => (
          <Card 
            key={profile.id} 
            className="group relative overflow-hidden rounded-lg cursor-pointer transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30"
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
      </div>
    </main>
  );
}
