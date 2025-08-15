
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Flame, MessageCircle, CalendarCheck, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/app', icon: Flame, label: 'Descobrir' },
  { href: '/app/messages', icon: MessageCircle, label: 'Mensagens' },
  { href: '/app/appointments', icon: CalendarCheck, label: 'Agendamentos' },
  { href: '/app/profile', icon: User, label: 'Perfil' },
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-background border-t border-border z-50 md:hidden">
      <nav className="flex h-full">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.label} href={item.href} className="flex-1 flex flex-col items-center justify-center text-xs gap-1 text-muted-foreground transition-colors">
              <item.icon className={cn("h-6 w-6", isActive && "text-primary")} />
              <span className={cn(isActive && "text-primary font-semibold")}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
