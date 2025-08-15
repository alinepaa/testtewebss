
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Info, Bot, User } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { db } from "@/lib/firebase";
import { ref, onValue, off, push, set, serverTimestamp, update, get } from "firebase/database";
import { useEffect, useState, useRef } from "react";
import Link from 'next/link';
import { conversationScript, type ConversationStep } from '@/lib/conversation-script';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface Appointment {
    id: string;
    profileId: string;
    profileName: string;
    profilePhoto: string;
    lastMessage: string;
    conversationStep?: string;
}

interface Message {
    id: string;
    text: string;
    senderId: string;
    timestamp: number;
    options?: { text: string; nextStep: string }[];
}

export default function MessagesPage() {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [selectedChat, setSelectedChat] = useState<Appointment | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const [isReplying, setIsReplying] = useState(false);
    
    // Fetch appointments
    useEffect(() => {
        if (user) {
            const appointmentsRef = ref(db, `appointments/${user.uid}`);
            const unsubscribe = onValue(appointmentsRef, (snapshot) => {
                const data = snapshot.val();
                const appointmentsList: Appointment[] = [];
                if (data) {
                    for (const key in data) {
                        appointmentsList.push({ ...data[key], id: key });
                    }
                    setAppointments(appointmentsList);
                    if (!selectedChat && appointmentsList.length > 0) {
                        setSelectedChat(appointmentsList[0]);
                    } else if (selectedChat) {
                        const updatedSelectedChat = appointmentsList.find(a => a.id === selectedChat.id);
                        setSelectedChat(updatedSelectedChat || null);
                    }
                } else {
                    setAppointments([]);
                    setSelectedChat(null);
                }
            });
            return () => unsubscribe();
        }
    }, [user, selectedChat?.id]);
    
    // Fetch messages for the selected chat
    useEffect(() => {
        if (user && selectedChat) {
            const chatId = [user.uid, selectedChat.profileId].sort().join('_');
            const messagesRef = ref(db, `messages/${chatId}`);
            
            const unsubscribe = onValue(messagesRef, (snapshot) => {
                const data = snapshot.val();
                const messagesList: Message[] = data 
                    ? Object.entries(data).map(([key, value]: [string, any]) => ({ id: key, ...value })).sort((a, b) => a.timestamp - b.timestamp)
                    : [];
                
                if (messagesList.length === 0) {
                    // Start conversation if no messages exist
                    handleUserChoice('start', 'start');
                } else {
                    setMessages(messagesList);
                }
            });

            return () => off(messagesRef, 'value', unsubscribe);
        } else {
            setMessages([]);
        }
    }, [user, selectedChat]);
    
     // Auto-scroll to bottom
     useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [messages]);

    const updateLastMessageAndStep = async (userId: string, otherUserId: string, lastMessage: string, step: string) => {
        const currentUserAppointmentRef = ref(db, `appointments/${userId}/${otherUserId}`);
        await update(currentUserAppointmentRef, { lastMessage, conversationStep: step });
    
        const otherUserAppointmentRef = ref(db, `appointments/${otherUserId}/${userId}`);
        const otherUserAppointmentSnapshot = await get(otherUserAppointmentRef);
        if (otherUserAppointmentSnapshot.exists()) {
            await update(otherUserAppointmentRef, { lastMessage, conversationStep: step });
        }
    }

    const handleUserChoice = async (choiceText: string, nextStep: string) => {
        if (!user || !selectedChat || isReplying) return;
        setIsReplying(true);

        const chatId = [user.uid, selectedChat.profileId].sort().join('_');
        const messagesRef = ref(db, `messages/${chatId}`);

        // 1. Add user's message (if not the initial trigger)
        if (choiceText !== 'start') {
            const userMessageData = {
                text: choiceText,
                senderId: user.uid,
                timestamp: serverTimestamp(),
            };
            const userMessageRef = push(messagesRef);
            await set(userMessageRef, userMessageData);
             await updateLastMessageAndStep(user.uid, selectedChat.profileId, choiceText, nextStep);
        }

        // 2. Process bot's response
        const stepDefinition = conversationScript[nextStep];
        if (stepDefinition) {
            // Delay for realistic response time
            setTimeout(async () => {
                const botMessageData = {
                    text: stepDefinition.text,
                    senderId: selectedChat.profileId,
                    timestamp: serverTimestamp(),
                    options: stepDefinition.options || [],
                };
                const botMessageRef = push(messagesRef);
                await set(botMessageRef, botMessageData);

                await updateLastMessageAndStep(user.uid, selectedChat.profileId, stepDefinition.text, nextStep);
                setIsReplying(false);
            }, choiceText === 'start' ? 0 : 1500); // No delay for initial message
        } else {
             setIsReplying(false);
        }
    };
    
    return (
        <main className="flex-1 grid grid-cols-1 md:grid-cols-[300px_1fr] lg:grid-cols-[350px_1fr] h-[calc(100vh-theme(spacing.16))]">
            <div className="flex flex-col border-r bg-secondary/50">
                <CardHeader>
                    <CardTitle>Conversas</CardTitle>
                </CardHeader>
                <ScrollArea className="flex-1">
                    <div className="p-2 space-y-1">
                        {appointments.map(appt => (
                             <button
                                key={appt.id}
                                className={`w-full text-left p-3 rounded-lg flex items-center gap-4 transition-colors ${selectedChat?.id === appt.id ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}
                                onClick={() => setSelectedChat(appt)}
                            >
                                <Avatar className="h-12 w-12 border-2 border-primary">
                                    <AvatarImage src={appt.profilePhoto} alt={appt.profileName} />
                                    <AvatarFallback>{appt.profileName ? appt.profileName[0] : 'P'}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 truncate">
                                    <p className="font-semibold">{appt.profileName}</p>
                                    <p className={`text-sm truncate ${selectedChat?.id === appt.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>{appt.lastMessage}</p>
                                 </div>
                            </button>
                        ))}
                         {appointments.length === 0 && (
                            <div className="text-center text-muted-foreground p-8">
                                <p>Nenhuma conversa ainda.</p>
                                <Button asChild variant="link" className="mt-2">
                                    <Link href="/app">Comece a explorar</Link>
                                </Button>
                            </div>
                         )}
                    </div>
                </ScrollArea>
            </div>
            <div className="flex flex-col h-full">
                {selectedChat ? (
                    <>
                        <div className="p-4 border-b flex items-center gap-4">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={selectedChat.profilePhoto} alt={selectedChat.profileName} />
                                <AvatarFallback>{selectedChat.profileName ? selectedChat.profileName[0] : 'P'}</AvatarFallback>
                            </Avatar>
                            <h2 className="text-xl font-bold">{selectedChat.profileName}</h2>
                        </div>
                        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
                            <div className="space-y-1">
                                <Alert className="mb-4 bg-secondary/50 border-secondary">
                                    <Info className="h-4 w-4" />
                                    <AlertTitle>Assistente de Agendamento</AlertTitle>
                                    <AlertDescription>
                                        {selectedChat.profileName} deixou respostas prontas para facilitar a marcação do encontro.
                                    </AlertDescription>
                                </Alert>

                                {messages.map(msg => (
                                    <div key={msg.id} className={`flex flex-col gap-2 ${msg.senderId === user?.uid ? 'items-end' : 'items-start'}`}>
                                        <div className={`flex items-end gap-2 ${msg.senderId === user?.uid ? 'justify-end' : 'justify-start'} w-full`}>
                                            {msg.senderId !== user?.uid && (
                                                <Avatar className="h-8 w-8">
                                                    <AvatarImage src={selectedChat.profilePhoto} />
                                                    <AvatarFallback>{selectedChat.profileName ? selectedChat.profileName[0] : 'P'}</AvatarFallback>
                                                </Avatar>
                                            )}
                                            <div className={`max-w-xs lg:max-w-md p-3 rounded-2xl ${msg.senderId === user?.uid ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-secondary rounded-bl-none'}`}>
                                                <p className="whitespace-pre-wrap">{msg.text}</p>
                                            </div>
                                        </div>

                                        {msg.senderId !== user?.uid && msg.options && msg.options.length > 0 && !isReplying && (
                                            <div className="flex flex-wrap gap-2 justify-start ml-10 mt-2">
                                                {msg.options.map((opt, index) => (
                                                    <Button 
                                                        key={index}
                                                        variant="outline"
                                                        size="sm"
                                                        className="h-auto whitespace-normal"
                                                        onClick={() => handleUserChoice(opt.text, opt.nextStep)}
                                                    >
                                                        {opt.text}
                                                    </Button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {isReplying && (
                                     <div className="flex items-end gap-2 justify-start">
                                         <Avatar className="h-8 w-8">
                                            <AvatarImage src={selectedChat.profilePhoto} />
                                            <AvatarFallback>{selectedChat.profileName ? selectedChat.profileName[0] : 'P'}</AvatarFallback>
                                        </Avatar>
                                        <div className="max-w-xs lg:max-w-md p-3 rounded-2xl bg-secondary rounded-bl-none">
                                            <div className="flex items-center gap-2">
                                                <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-75"></span>
                                                <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-150"></span>
                                                <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-300"></span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                         <div className="p-4 border-t bg-secondary/50">
                            <div className="text-center text-muted-foreground text-sm">
                                {isReplying ? `${selectedChat.profileName} está digitando...` : 'Selecione uma opção para continuar.'}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-1 items-center justify-center text-muted-foreground">
                        <p>Selecione uma conversa para começar a conversar.</p>
                    </div>
                )}
            </div>
        </main>
    )
}

    