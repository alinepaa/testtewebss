
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { mockProfiles, pricingOptions } from '@/lib/data';
import type { Profile } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { useRouter, useSearchParams } from 'next/navigation';
import { MapPin, ShieldCheck, Lock, Flame } from 'lucide-react';
import { use } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { OnboardingTour } from '@/components/onboarding-tour';
import { useAuth } from '@/components/auth-provider';
import { db } from '@/lib/firebase';
import { ref, onValue, remove, runTransaction, get } from 'firebase/database';
import { format, isValid } from 'date-fns';
import { CancellationAlert } from '@/components/cancellation-alert';
import { ActivityNotification } from '@/components/activity-notification';
import { cities } from '@/lib/cities';
import { Skeleton } from '@/components/ui/skeleton';

interface Appointment {
    id: string;
    profileId: string;
    profileName: string;
    date: string;
    price: number;
}

// Fisher-Yates shuffle algorithm
const shuffleArray = (array: any[]) => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
  return array;
}

const PAGE_SIZE = 10;

export default function DiscoverPage() {
  const [allProfiles, setAllProfiles] = useState<Profile[]>([]);
  const [displayedProfiles, setDisplayedProfiles] = useState<Profile[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const { user } = useAuth();
  const [userCity, setUserCity] = useState<string>('');
  const [cancelledAppointment, setCancelledAppointment] = useState<Appointment | null>(null);
  const [activityNotification, setActivityNotification] = useState<{profile: Profile, message: string} | null>(null);

  const observer = useRef<IntersectionObserver>();
  const lastProfileElementRef = useCallback((node: HTMLDivElement) => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        setPage(prevPage => prevPage + 1);
      }
    });
    if (node) observer.current.observe(node);
  }, [isLoading, hasMore]);

  useEffect(() => {
    // Only show onboarding if the query param is present
    if (searchParams.get('onboarding') === 'true') {
      setShowOnboarding(true);
    }
  }, [searchParams]);

  // Shuffle profiles on initial load
  useEffect(() => {
    const shuffledProfiles = shuffleArray([...mockProfiles]);
    setAllProfiles(shuffledProfiles);
    setDisplayedProfiles(shuffledProfiles.slice(0, PAGE_SIZE));
    setHasMore(shuffledProfiles.length > PAGE_SIZE);
  }, []);

  // Load more profiles when page changes
  useEffect(() => {
    if (page > 1) {
      setIsLoading(true);
      const nextPageProfiles = allProfiles.slice(0, page * PAGE_SIZE);
      // Simulate network delay
      setTimeout(() => {
        setDisplayedProfiles(nextPageProfiles);
        setHasMore(nextPageProfiles.length < allProfiles.length);
        setIsLoading(false);
      }, 500);
    }
  }, [page, allProfiles]);

  // Fetch user's city
  useEffect(() => {
    if (user) {
        const userRef = ref(db, `users/${user.uid}`);
        const unsubscribe = onValue(userRef, (snapshot) => {
            const data = snapshot.val();
            if (data && data.city) {
                const cityLabel = cities.find(c => c.value === data.city)?.label || data.city;
                setUserCity(cityLabel);
            }
        });
        return () => unsubscribe();
    }
  }, [user]);

  // Update online status periodically
  useEffect(() => {
    const updateOnlineStatus = () => {
        setAllProfiles(prevProfiles => {
            const maxOnline = 5; 
            let onlineCount = 0;

            // First, count currently online profiles
            prevProfiles.forEach(p => {
                if(p.isOnline) onlineCount++;
            });

            return prevProfiles.map(profile => {
                let isOnline = profile.isOnline;
                // Randomly toggle status
                if (Math.random() < 0.2) { // 20% chance to toggle
                    if (isOnline) {
                        isOnline = false;
                        onlineCount--;
                    } else if (onlineCount < maxOnline) {
                        isOnline = true;
                        onlineCount++;
                    }
                }
                return { ...profile, isOnline };
            });
        });
    };

    const intervalId = setInterval(updateOnlineStatus, 5000); // Update every 5 seconds
    return () => clearInterval(intervalId);
  }, []);


  useEffect(() => {
    if (user) {
        const appointmentsRef = ref(db, `appointments/${user.uid}`);
        onValue(appointmentsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const today = format(new Date(), 'yyyy-MM-dd');
                for (const key in data) {
                    const appointment = { ...data[key], id: key };

                    if (appointment.date) {
                         const appointmentDate = new Date(appointment.date.split('T')[0]); // Consider only the date part
                        
                        if (isValid(appointmentDate)) {
                            // The date in Firebase is yyyy-MM-dd. We add a day for timezone consistency.
                            appointmentDate.setDate(appointmentDate.getDate() + 1);
                            const formattedAppointmentDate = format(appointmentDate, 'yyyy-MM-dd');
                            
                            if (formattedAppointmentDate === today) {
                                setCancelledAppointment(appointment);
                                break; 
                            }
                        }
                    }
                }
            }
        }, { onlyOnce: true }); 
    }
  }, [user]);

  // Activity Notifications logic
  useEffect(() => {
    let activityTimeout: NodeJS.Timeout;

    const scheduleNotification = () => {
        const randomDelay = Math.random() * (60000 - 20000) + 20000; // 20s to 60s
        activityTimeout = setTimeout(showRandomNotification, randomDelay);
    };

    const showRandomNotification = () => {
        const availableProfiles = [...mockProfiles];
        const randomProfile = availableProfiles[Math.floor(Math.random() * availableProfiles.length)];
        const messages = [
            'acabou de ficar online!',
            'visualizou seu perfil.',
            'está na sua área!',
        ];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];

        setActivityNotification({
            profile: randomProfile,
            message: `${randomProfile.name} ${randomMessage}`
        });

        // Hide notification after 5 seconds and schedule the next one
        setTimeout(() => {
            setActivityNotification(null);
            scheduleNotification();
        }, 5000);
    };

    scheduleNotification();

    return () => clearTimeout(activityTimeout);
  }, []);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    // Remove query param from URL without reloading the page
    const newUrl = window.location.pathname;
    window.history.replaceState({ ...window.history.state, as: newUrl, url: newUrl }, '', newUrl);
    // Then navigate to the profile page
    router.push('/app/profile');
  };

  const handleCancellationAlertClose = async () => {
    if (user && cancelledAppointment) {
      const userRef = ref(db, `users/${user.uid}`);
      // Use a transaction to safely update the balance
      await runTransaction(userRef, (currentUser) => {
        if (currentUser) {
          currentUser.balance = (currentUser.balance || 0) + cancelledAppointment.price;
        }
        return currentUser;
      });

      // Remove appointment from both users' trees
      const appointmentRef = ref(db, `appointments/${user.uid}/${cancelledAppointment.profileId}`);
      remove(appointmentRef);
      const otherUserAppointmentRef = ref(db, `appointments/${cancelledAppointment.profileId}/${user.uid}`);
      remove(otherUserAppointmentRef);
      
      setCancelledAppointment(null);
    }
  };


  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
      {showOnboarding && <OnboardingTour onComplete={handleOnboardingComplete} />}
      {cancelledAppointment && (
        <CancellationAlert
          profileName={cancelledAppointment.profileName}
          refundAmount={cancelledAppointment.price}
          onClose={handleCancellationAlertClose}
        />
      )}
      {activityNotification && (
          <ActivityNotification 
            profile={activityNotification.profile}
            message={activityNotification.message}
          />
      )}
      <h1 className="text-3xl font-bold tracking-tight">Descobrir</h1>
        <div className="flex items-center gap-2 mt-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <p>Disponível em</p>
          {userCity ? (
             <span className="flex items-center gap-1.5 font-semibold text-primary">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/75 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                {userCity}
            </span>
          ) : (
             'sua região'
          )}
        </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mt-6">
        {displayedProfiles.map((profile, index) => {
          const cardProps = {
            className: cn(
                "group relative overflow-hidden rounded-lg cursor-pointer transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl",
                profile.isOnline ? 'shadow-primary/30' : 'shadow-black/30'
            ),
            onClick: () => router.push(`/app/profile/${profile.id}`)
          };
          if (displayedProfiles.length === index + 1) {
             return (
               <Card key={profile.id} {...cardProps} ref={lastProfileElementRef}>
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
                          {profile.isHot && <Flame className="h-5 w-5 text-red-500 animate-pulseFlame" style={{ animationDuration: '3s' }} />}
                         <ShieldCheck className="h-5 w-5 text-green-400" />
                     </div>
                 </div>
               </Card>
             );
          }
          return (
             <Card key={profile.id} {...cardProps}>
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
                        {profile.isHot && <Flame className="h-5 w-5 text-red-500 animate-pulseFlame" style={{ animationDuration: '3s' }} />}
                       <ShieldCheck className="h-5 w-5 text-green-400" />
                   </div>
               </div>
             </Card>
           );
        })}
        {isLoading && Array.from({ length: 4 }).map((_, i) => (
          <Card key={`skeleton-${i}`} className="overflow-hidden rounded-lg">
            <Skeleton className="w-full h-[250px] sm:h-[300px]" />
          </Card>
        ))}

        {!hasMore && (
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
        )}
      </div>
    </main>
  );
}
