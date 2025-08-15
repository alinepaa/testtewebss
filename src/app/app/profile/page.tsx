'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Camera } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { db } from "@/lib/firebase";
import { ref, onValue, update, remove } from "firebase/database";
import { useEffect, useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

interface UserProfile {
    name: string;
    age: string;
    email: string;
    bio: string;
    interests: { [key: string]: string };
    photoURL?: string;
}

export default function ProfilePage() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [profile, setProfile] = useState<Partial<UserProfile>>({
        name: '',
        age: '',
        email: '',
        bio: '',
        interests: {},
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
                        interests: data.interests || {} 
                    });
                } else {
                    setProfile({ name: user.displayName || '', email: user.email || '', interests: {} });
                }
            });
            return () => unsubscribe();
        }
    }, [user]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setProfile(prev => ({...prev, [id]: value }));
    }

    const handleAddInterest = () => {
        if (newInterest.trim() && user) {
            const interestKey = newInterest.trim().toLowerCase().replace(/\s/g, '-');
            const userInterestsRef = ref(db, `users/${user.uid}/interests/${interestKey}`);
            update(ref(db, `users/${user.uid}/interests`), { [interestKey]: newInterest.trim() });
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
                const { email, photoURL, interests, ...profileData } = profile;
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
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <h1 className="text-3xl font-bold tracking-tight mb-6">Gerenciar Perfil</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <Card>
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
            </div>
            <div className="lg:col-span-2">
                <Card>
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
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" value={profile.email || ''} disabled />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="bio">Sua bio</Label>
                                <Textarea id="bio" placeholder="Escreva algo que chame a atenção..." rows={4} value={profile.bio || ''} onChange={handleInputChange} />
                            </div>
                            <div className="space-y-2">
                                <Label>Seus Interesses</Label>
                                <div className="p-3 border rounded-md min-h-[40px] flex flex-wrap gap-2">
                                    {profile.interests && Object.keys(profile.interests).length > 0 ? 
                                     Object.entries(profile.interests).map(([key, value]) => (
                                        <Badge key={key} variant="secondary" className="group/badge cursor-pointer" onClick={() => handleRemoveInterest(key)}>
                                            {value} 
                                            <span className="ml-2 text-xs opacity-0 group-hover/badge:opacity-100 transition-opacity">x</span>
                                        </Badge>
                                     )) : (
                                        <p className="text-sm text-muted-foreground">Adicione seus interesses.</p>
                                     )
                                    }
                                </div>
                                <div className="flex gap-2">
                                    <Input placeholder="Adicionar novo interesse..." value={newInterest} onChange={(e) => setNewInterest(e.target.value)} onKeyDown={(e) => {if(e.key === 'Enter') {e.preventDefault(); handleAddInterest();}}} />
                                    <Button type="button" onClick={handleAddInterest}>Adicionar</Button>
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
