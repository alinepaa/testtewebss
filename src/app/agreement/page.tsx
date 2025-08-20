
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, ShieldCheck, ArrowRight, Sparkles, HeartPulse, BedDouble, MapPin } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const features = [
    { text: "Oral completo, do jeito que você gosta.", icon: HeartPulse },
    { text: "Anal liberado, sem tabus e sem frescura.", icon: Sparkles },
    { text: "Beijo grego para levar você ao limite.", icon: CheckCircle },
    { text: "Finalização onde você preferir (boca, corpo...).", icon: BedDouble },
    { text: "Total discrição e segurança para você.", icon: ShieldCheck },
];

export default function AgreementPage() {
    const router = useRouter();
    const [userCity, setUserCity] = useState<string | null>(null);

    useEffect(() => {
        fetch("https://ipapi.co/json/")
            .then(res => res.json())
            .then(data => {
                if (data && data.city) {
                    setUserCity(data.city);
                } else {
                    setUserCity("sua cidade");
                }
            })
            .catch(() => {
                setUserCity("sua cidade"); // Fallback in case of error
            });
    }, []);


    const handleAgree = () => {
        // Redirects to Isadora's profile to start the scheduling process
        router.push('/app/profile/34');
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 animate-fadeIn">
            <div className="w-full max-w-2xl">
                <Card className="shadow-2xl shadow-primary/10 border-none bg-secondary/50">
                    <CardHeader className="text-center items-center">
                        <Image
                            src="https://i.imgpost.net/2025/08/20/CteWu.png"
                            alt="Isadora"
                            width={120}
                            height={120}
                            className="rounded-full border-4 border-primary shadow-lg"
                            data-ai-hint="woman model"
                        />
                        <CardTitle className="text-3xl font-headline mt-4">Tudo pronto para seu encontro com a Isadora</CardTitle>
                        <CardDescription className="text-lg flex items-center justify-center gap-2">
                             <MapPin className="h-5 w-5 text-muted-foreground" />
                            {userCity ? (
                                <>
                                    Ela está em <span className="font-bold text-primary">{userCity}</span>, a apenas <span className="font-bold text-primary">4km</span> de você.
                                </>
                            ) : (
                                <span>Detectando sua localização...</span>
                            )}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center">
                        <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 w-full">
                            <h3 className="text-xl font-bold text-center mb-4">O que ela topa fazer:</h3>
                            <ul className="space-y-3">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-center gap-3 text-md">
                                        <feature.icon className="h-6 w-6 text-primary flex-shrink-0" />
                                        <span>{feature.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <p className="text-center text-sm text-muted-foreground mt-6">
                            Ao continuar, você concorda com os termos de serviço e confirma que tem mais de 18 anos.
                        </p>

                        <Button
                            size="lg"
                            className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg shadow-accent/20 transition-transform duration-300 hover:scale-105 h-14 px-10 text-lg mt-6 w-full max-w-md"
                            onClick={handleAgree}
                            disabled={!userCity}
                        >
                            Eu concordo e quero agendar
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
