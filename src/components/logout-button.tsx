'use client';

import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';
import { LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function LogoutButton() {
  const router = useRouter();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error: any) {
        toast({
            title: "Erro ao sair",
            description: error.message,
            variant: "destructive",
        });
    }
  };

  return (
    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleLogout}>
      <LogOut className="h-4 w-4" />
    </Button>
  );
}
