import { Flame } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function AuthLayout({ children, title, description, footerLink, footerText }: { children: React.ReactNode; title: string; description: string, footerLink: string, footerText: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Link href="/" className="flex items-center gap-2">
            <Flame className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline">Só Do Job</h1>
          </Link>
        </div>
        <Card className="shadow-2xl shadow-primary/10 border-none bg-secondary/50">
            <CardHeader className="text-center">
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
              {children}
            </CardContent>
        </Card>
        <p className="px-8 text-center text-sm text-muted-foreground mt-4">
          <Link href={footerLink} className="underline underline-offset-4 hover:text-primary">
            {footerText}
          </Link>
        </p>
      </div>
    </div>
  );
}
