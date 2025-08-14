'use client';

import { useState } from 'react';
import { mockProfiles } from '@/lib/data';
import type { Profile } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, MapPin } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Calendar } from '@/components/ui/calendar';
import { addDays, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function DiscoverPage() {
  const [profiles] = useState<Profile[]>(mockProfiles);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const { toast } = useToast();

  const handleScheduleClick = () => {
    setShowCalendar(true);
  };

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
  }

  const confirmSchedule = () => {
    if (selectedDate && selectedProfile) {
        toast({
          title: "Encontro Agendado!",
          description: `Seu encontro com ${selectedProfile.name} foi marcado para ${format(selectedDate, "PPP", { locale: ptBR })}.`,
        });
        closeDialog();
    }
  }

  const closeDialog = () => {
    setSelectedProfile(null);
    setShowCalendar(false);
    setSelectedDate(undefined);
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const sixDaysFromNow = addDays(new Date(), 6);

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Descobrir</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {profiles.map((profile) => (
          <Card 
            key={profile.id} 
            className="group relative overflow-hidden rounded-lg cursor-pointer transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/30"
            onClick={() => setSelectedProfile(profile)}
          >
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

      <Dialog open={!!selectedProfile} onOpenChange={closeDialog}>
        <DialogContent className="sm:max-w-[425px] md:max-w-[600px] bg-secondary border-none">
          {selectedProfile && (
            <>
              {!showCalendar ? (
                <>
                  <DialogHeader>
                    <div className="relative h-64 w-full rounded-t-lg overflow-hidden">
                        <Image
                            src={selectedProfile.photos[0]}
                            alt={selectedProfile.name}
                            layout="fill"
                            objectFit="cover"
                            data-ai-hint="woman portrait"
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
                    </div>
                    <div className="p-6 pt-4">
                        <DialogTitle className="text-3xl font-bold">{selectedProfile.name}, {selectedProfile.age}</DialogTitle>
                        <DialogDescription className="flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4" />
                            A {selectedProfile.distance} km de distância
                        </DialogDescription>
                    </div>
                  </DialogHeader>
                  <div className="px-6 pb-6 space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Sobre mim</h4>
                      <p className="text-muted-foreground">{selectedProfile.bio}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Interesses</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProfile.interests.map(interest => (
                          <Badge key={interest} variant="outline" className="text-sm">{interest}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <DialogFooter className="p-6 pt-0 bg-secondary">
                      <DialogClose asChild>
                        <Button variant="ghost">Fechar</Button>
                      </DialogClose>
                      <Button onClick={handleScheduleClick} className="bg-primary hover:bg-primary/90 font-bold">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        Agendar Encontro
                      </Button>
                  </DialogFooter>
                </>
              ) : (
                <>
                    <DialogHeader>
                        <DialogTitle>Escolha uma data</DialogTitle>
                        <DialogDescription>Selecione o melhor dia para encontrar {selectedProfile.name}.</DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-center">
                        <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={handleDateSelect}
                            disabled={{ before: sixDaysFromNow }}
                            locale={ptBR}
                            initialFocus
                        />
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setShowCalendar(false)}>Voltar</Button>
                        <Button onClick={confirmSchedule} disabled={!selectedDate}>
                            Confirmar Agendamento
                        </Button>
                    </DialogFooter>
                </>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
