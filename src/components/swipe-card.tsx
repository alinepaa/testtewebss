'use client';
import type { Profile } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface SwipeCardProps {
  profile: Profile;
}

export function SwipeCard({ profile }: SwipeCardProps) {
  return (
    <Card className="w-full max-w-sm h-[550px] overflow-hidden rounded-2xl shadow-2xl relative border-none bg-secondary">
      <Image
        src={profile.photos[0]}
        alt={profile.name}
        fill
        sizes="(max-width: 640px) 100vw, 384px"
        style={{ objectFit: 'cover' }}
        className="z-0"
        data-ai-hint="woman portrait"
        priority={true}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/0 z-10" />
      <CardContent className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
        <h3 className="text-3xl font-bold">{profile.name}, {profile.age}</h3>
        <p className="text-sm mt-1">{profile.distance} km de distância</p>
        <p className="mt-2 text-base text-neutral-300 line-clamp-2">{profile.bio}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {profile.interests.slice(0, 4).map(interest => (
            <Badge key={interest} variant="secondary" className="bg-white/20 text-white border-none backdrop-blur-sm">
              {interest}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
