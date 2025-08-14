import { AuthLayout } from '@/components/auth-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SignupPage() {
  return (
    <AuthLayout
      title="Crie sua conta"
      description="Comece sua jornada para encontros incríveis."
      footerLink="/login"
      footerText="Já tem uma conta? Faça login"
    >
      <form className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="name">Nome</Label>
          <Input id="name" placeholder="Seu nome" required className="bg-secondary" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="seu@email.com" required className="bg-secondary" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Senha</Label>
          <Input id="password" type="password" required className="bg-secondary" />
        </div>
        <Button type="submit" className="w-full bg-primary hover:bg-primary/90 mt-2 font-bold">Criar Conta</Button>
      </form>
    </AuthLayout>
  );
}
