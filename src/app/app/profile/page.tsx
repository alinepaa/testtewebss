import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Camera } from "lucide-react";

export default function ProfilePage() {
    const userInterests = ['Viagens', 'Fotografia', 'Gatos', 'Netflix', 'Dança', 'Vinho'];
  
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
                                <AvatarImage src="https://placehold.co/400x400.png" alt="User avatar" data-ai-hint="profile person" />
                                <AvatarFallback>M</AvatarFallback>
                            </Avatar>
                            <Button size="icon" className="absolute bottom-2 right-2 rounded-full h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity bg-primary hover:bg-primary/90">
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
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nome</Label>
                                    <Input id="name" defaultValue="Meu Nome" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="age">Idade</Label>
                                    <Input id="age" type="number" defaultValue="28" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" defaultValue="meu.email@fogo.com" disabled />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="bio">Sua bio</Label>
                                <Textarea id="bio" placeholder="Escreva algo que chame a atenção..." rows={4} defaultValue="Desenvolvedor apaixonado por novas tecnologias e um bom café. Nas horas vagas, gosto de explorar a cidade e descobrir novos restaurantes. Procurando uma conexão genuína e divertida."/>
                            </div>
                            <div className="space-y-2">
                                <Label>Seus Interesses</Label>
                                <div className="p-3 border rounded-md min-h-[40px] flex flex-wrap gap-2">
                                    {userInterests.map(interest => (
                                        <Badge key={interest} variant="secondary">{interest}</Badge>
                                    ))}
                                </div>
                                 <Input placeholder="Adicionar novo interesse..."/>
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
