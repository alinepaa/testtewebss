
'use client';

import { useEffect, useState } from 'react';
import type { Profile } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

interface ActivityNotificationProps {
    profile: Profile;
    message: string;
}

export function ActivityNotification({ profile, message }: ActivityNotificationProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Mount animation
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsVisible(false);
    }

    return (
        <div className={cn(
            "fixed bottom-20 left-4 z-50 w-full max-w-xs p-4 rounded-xl shadow-2xl bg-secondary/80 backdrop-blur-lg border border-primary/20",
            "transition-all duration-500 ease-in-out transform md:bottom-4",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
            <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-primary">
                    <AvatarImage src={profile.photos[0]} alt={profile.name} />
                    <AvatarFallback>{profile.name[0]}</AvatarFallback>
                </Avatar>
                <p className="text-sm font-medium text-foreground flex-1">
                   {message}
                </p>
                <button onClick={handleClose} className="p-1 rounded-full hover:bg-primary/10">
                    <X className="h-4 w-4 text-muted-foreground" />
                </button>
            </div>
        </div>
    )
}
