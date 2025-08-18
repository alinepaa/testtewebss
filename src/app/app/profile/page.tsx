
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Camera, PlusCircle, Wallet } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { db } from "@/lib/firebase";
import { ref, onValue, update, remove } from "firebase/database";
import { useEffect, useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

interface UserProfile {
    name: string;
    age: string;
    city: string;
    email: string;
    bio: string;
    interests: { [key: string]: string };
    photoURL?: string;
    balance?: number;
}

const suggestedInterests = [
    'Netflix', 'Vinho', 'Viagens', 'Música', 'Festas', 'Bares', 'Cozinhar', 'Academia', 'Conversas ousadas', 'Massagens', 'Lingerie', 'Dança', 'Fetiches', 'Aventura', 'Dominar', 'Jogos'
];

export default function ProfilePage() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [profile, setProfile] = useState<Partial<UserProfile>>({
        name: '',
        age: '',
        city: '',
        email: '',
        bio: '',
        interests: {},
        balance: 0,
    });
    const [newInterest, setNewInterest] = useState('');
    const [ephemeralPhotoUrl, setEphemeralPhotoUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);


    useEffect(() => {
        if (user) {
            const userRef = ref(db, 'users/' + user.uid);
            const unsubscribe = onValue(userRef, (snapshot) => {
                const data = snapshot.val();
                if (data) {
                    setProfile({ 
                        ...data, 
                        email: user.email || '', 
                        interests: data.interests || {},
                        balance: data.balance || 0,
                    });
                } else {
                    setProfile({ name: user.displayName || '', email: user.email || '', interests: {}, balance: 0 });
                }
            });
            return () => unsubscribe();
        }
    }, [user]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setProfile(prev => ({...prev, [id]: value }));
    }

    const handleAddInterest = (interest?: string) => {
        const interestToAdd = interest || newInterest.trim();
        if (interestToAdd && user) {
            const interestKey = interestToAdd.toLowerCase().replace(/\s/g, '-');
            const currentInterests = profile.interests || {};
            if (Object.values(currentInterests).map(i => i.toLowerCase()).includes(interestToAdd.toLowerCase())) {
                 toast({
                    title: "Opa!",
                    description: "Este interesse já foi adicionado.",
                    variant: "destructive"
                });
                return;
            }
            update(ref(db, `users/${user.uid}/interests`), { ...currentInterests, [interestKey]: interestToAdd });
            setNewInterest('');
        }
    }

    const handleRemoveInterest = (interestKey: string) => {
        if(user) {
            const interestRef = ref(db, `users/${user.uid}/interests/${interestKey}`);
            remove(interestRef);
        }
    };

    const handleSaveChanges = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (user) {
            const userRef = ref(db, 'users/' + user.uid);
            try {
                // Exclude email from the profile data being saved
                const { email, photoURL, interests, balance, ...profileData } = profile;
                await update(userRef, profileData);
                toast({
                    title: "Sucesso!",
                    description: "Seu perfil foi atualizado.",
                });
            } catch (error: any) {
                toast({
                    title: "Erro",
                    description: "Não foi possível salvar as alterações.",
                    variant: "destructive",
                });
            }
        }
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const tempUrl = URL.createObjectURL(file);
            setEphemeralPhotoUrl(tempUrl);
        }
    };
  
    return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fadeIn">
        <h1 className="text-3xl font-bold tracking-tight mb-6">Gerenciar Perfil</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-8">
                <Card className="animate-card-in">
                    <CardHeader>
                        <CardTitle>Foto de Perfil</CardTitle>
                        <CardDescription>Sua foto principal. Capriche!</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center gap-4">
                         <div className="relative group">
                            <Avatar className="h-40 w-40">
                                <AvatarImage src={ephemeralPhotoUrl || "https://placehold.co/400x400.png"} alt="User avatar" data-ai-hint="profile person" />
                                <AvatarFallback>{profile.name?.[0]}</AvatarFallback>
                            </Avatar>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handlePhotoChange}
                                className="hidden"
                                accept="image/*"
                            />
                            <Button size="icon" className="absolute bottom-2 right-2 rounded-full h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity bg-primary hover:bg-primary/90" onClick={() => fileInputRef.current?.click()}>
                                <Camera className="h-5 w-5"/>
                                <span className="sr-only">Trocar foto</span>
                            </Button>
                        </div>
                         <Button variant="outline" className="w-full">Ver outras fotos</Button>
                    </CardContent>
                </Card>
                <Card className="animate-card-in" style={{ '--delay': '100ms' } as React.CSSProperties}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Wallet className="text-primary"/>
                            Seu Saldo
                        </CardTitle>
                        <CardDescription>Use seu saldo para agendar novos encontros.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold text-center text-primary">
                            R$ {profile.balance?.toFixed(2).replace('.', ',') || '0,00'}
                        </p>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <Card className="animate-card-in" style={{ '--delay': '200ms' } as React.CSSProperties}>
                    <CardHeader>
                        <CardTitle>Seus Detalhes</CardTitle>
                        <CardDescription>Conte um pouco sobre você para o mundo.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-6" onSubmit={handleSaveChanges}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nome</Label>
                                    <Input id="name" value={profile.name || ''} onChange={handleInputChange} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="age">Idade</Label>
                                    <Input id="age" type="number" value={profile.age || ''} onChange={handleInputChange} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="city">Cidade</Label>
                                    <Input id="city" value={profile.city || ''} onChange={handleInputChange} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" value={profile.email || ''} disabled />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="bio">Sua bio</Label>
                                <Textarea id="bio" placeholder="Escreva algo que chame a atenção..." rows={4} value={profile.bio || ''} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <Label>Seus Interesses</Label>
                                    <div className="p-3 border rounded-md min-h-[60px] flex flex-wrap gap-2">
                                        {profile.interests && Object.keys(profile.interests).length > 0 ? 
                                        Object.entries(profile.interests).map(([key, value]) => (
                                            <Badge key={key} variant="secondary" className="group/badge cursor-pointer text-sm" onClick={() => handleRemoveInterest(key)}>
                                                {value} 
                                                <span className="ml-2 text-xs opacity-0 group-hover/badge:opacity-100 transition-opacity">x</span>
                                            </Badge>
                                        )) : (
                                            <p className="text-sm text-muted-foreground">Adicione seus interesses para melhores matches.</p>
                                        )
                                        }
                                    </div>
                                </div>
                                <div>
                                    <Label>Sugestões de Interesses</Label>
                                    <div className="p-3 border-dashed border-2 rounded-md min-h-[60px] flex flex-wrap gap-2">
                                        {suggestedInterests.map(interest => (
                                            <Button
                                                key={interest}
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                className="h-auto"
                                                onClick={() => handleAddInterest(interest)}
                                            >
                                                <PlusCircle className="h-3 w-3 mr-1.5" />
                                                {interest}
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                                 <div>
                                    <Label htmlFor="newInterest">Adicionar outro interesse</Label>
                                    <div className="flex gap-2">
                                        <Input id="newInterest" placeholder="Digite um interesse..." value={newInterest} onChange={(e) => setNewInterest(e.target.value)} onKeyDown={(e) => {if(e.key === 'Enter') {e.preventDefault(); handleAddInterest();}}} />
                                        <Button type="button" onClick={() => handleAddInterest()}>Adicionar</Button>
                                    </div>
                                 </div>
                            </div>
                            <div className="flex justify-end">
                                <Button type="submit" className="bg-primary hover:bg-primary/90 font-bold">Salvar Alterações</Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    </main>
    );
}
