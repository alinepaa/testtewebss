

'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Info, Bot, User, ArrowLeft } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { db } from "@/lib/firebase";
import { ref, onValue, off, push, set, serverTimestamp, update, get } from "firebase/database";
import { useEffect, useState, useRef } from "react";
import Link from 'next/link';
import { getConversationScript } from '@/lib/conversation-script';
import type { ConversationStep } from '@/lib/conversation-script';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { locationOptions } from "../profile/[id]/page";
import { pricingOptions } from "@/lib/data";

interface Appointment {
    id: string;
    profileId: string;
    profileName: string;
    profilePhoto: string;
    lastMessage: string;
    conversationStep?: string;
    date: string;
    location: string;
    pricingId: string;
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
    const conversationInitializedRef = useRef<Set<string>>(new Set());
    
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
                     // Sort by last message timestamp (needs to be stored)
                    setAppointments(appointmentsList.reverse()); // Show most recent first
                    
                    if (selectedChat) {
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
    }, [user]);
    
    // Start conversation if needed
    useEffect(() => {
        if (user && selectedChat && !messages.length) {
            const chatId = [user.uid, selectedChat.profileId].sort().join('_');
            if (!conversationInitializedRef.current.has(chatId)) {
                conversationInitializedRef.current.add(chatId);
                // Use a short timeout to prevent race conditions with message fetching
                setTimeout(() => {
                    handleUserChoice('start_confirmation', 'start_confirmation');
                }, 100);
            }
        }
    }, [user, selectedChat, messages.length]);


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
                setMessages(messagesList);
            });

            return () => {
                off(messagesRef, 'value', unsubscribe);
            }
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
    }, [messages, isReplying]);

    const updateLastMessageAndStep = async (userId: string, otherUserId: string, lastMessage: string, step: string) => {
        const currentUserAppointmentRef = ref(db, `appointments/${userId}/${otherUserId}`);
        await update(currentUserAppointmentRef, { lastMessage, conversationStep: step });
    
        const otherUserAppointmentRef = ref(db, `appointments/${otherUserId}/${userId}`);
        const otherUserAppointmentSnapshot = await get(otherUserAppointmentRef);
        if (otherUserAppointmentSnapshot.exists()) {
            await update(otherUserAppointmentRef, { lastMessage, conversationStep: step });
        }
    }

    const handleUserChoice = async (choiceText: string, nextStepKey: string) => {
        if (!user || !selectedChat || (isReplying && nextStepKey !== 'start_confirmation')) return;
        setIsReplying(true);
    
        const chatId = [user.uid, selectedChat.profileId].sort().join('_');
        const messagesRef = ref(db, `messages/${chatId}`);
    
        // 1. Add user's message (if not the initial trigger)
        if (nextStepKey !== 'start_confirmation') {
            const userMessageData = {
                text: choiceText,
                senderId: user.uid,
                timestamp: serverTimestamp(),
            };
            const userMessageRef = push(messagesRef);
            await set(userMessageRef, userMessageData);
            await updateLastMessageAndStep(user.uid, selectedChat.profileId, choiceText, nextStepKey);
        }
    
        // 2. Get the dynamic conversation script
        const conversationScript = getConversationScript(selectedChat);
        const stepDefinition = conversationScript[nextStepKey as keyof typeof conversationScript];
    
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
    
                // Update the last message and conversation step in the appointment object
                await updateLastMessageAndStep(user.uid, selectedChat.profileId, stepDefinition.text, nextStepKey);
    
                setIsReplying(false);
            }, nextStepKey === 'start_confirmation' ? 500 : 1500); // Shorter delay for the initial message
        } else {
            setIsReplying(false);
        }
    };

    const handleSelectChat = (chat: Appointment) => {
        setMessages([]); // Clear previous messages
        if (user) {
          conversationInitializedRef.current.delete([user.uid, chat.profileId].sort().join('_'));
        }
        setSelectedChat(chat);
    };

    const handleBackToList = () => {
        setSelectedChat(null);
    };
    
    return (
        <main className="flex-1 grid grid-cols-1 md:grid-cols-[300px_1fr] lg:grid-cols-[350px_1fr] h-full overflow-hidden relative animate-fadeIn">
            {/* Chat List - Mobile & Desktop */}
            <div className={cn(
                "flex flex-col border-r bg-secondary/50 h-full",
                "md:flex", // Always flex on desktop
                selectedChat ? "hidden" : "flex" // On mobile, hide if a chat is selected
            )}>
                <CardHeader>
                    <CardTitle>Conversas</CardTitle>
                </CardHeader>
                <ScrollArea className="flex-1">
                    <div className="p-2 space-y-1">
                        {appointments.map(appt => (
                             <button
                                key={appt.id}
                                className={`w-full text-left p-2 rounded-lg flex items-center gap-3 transition-colors active:scale-95 ${selectedChat?.id === appt.id ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}
                                onClick={() => handleSelectChat(appt)}
                            >
                                <Avatar className="h-12 w-12 border-2 border-primary">
                                    <AvatarImage src={appt.profilePhoto} alt={appt.profileName} />
                                    <AvatarFallback>{appt.profileName ? appt.profileName[0] : 'P'}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-sm truncate">{appt.profileName}</p>
                                    <p className={`text-xs truncate ${selectedChat?.id === appt.id ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>{appt.lastMessage}</p>
                                 </div>
                            </button>
                        ))}
                         {appointments.length === 0 && (
                            <div className="text-center text-muted-foreground p-8">
                                <p className="text-sm">Nenhuma conversa ainda.</p>
                                <Button asChild variant="link" className="mt-2 text-sm">
                                    <Link href="/app">Comece a explorar</Link>
                                </Button>
                            </div>
                         )}
                    </div>
                </ScrollArea>
            </div>
            
            {/* Chat View - Mobile & Desktop */}
            <div className={cn(
                "flex flex-col h-full",
                "md:flex", // Always flex on desktop
                selectedChat ? "flex" : "hidden" // On mobile, show only if a chat is selected
            )}>
                {selectedChat ? (
                    <>
                        <div className="p-2 border-b flex items-center gap-3 flex-shrink-0">
                             <Button variant="ghost" size="icon" className="md:hidden" onClick={handleBackToList}>
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={selectedChat.profilePhoto} alt={selectedChat.profileName} />
                                <AvatarFallback>{selectedChat.profileName ? selectedChat.profileName[0] : 'P'}</AvatarFallback>
                            </Avatar>
                            <h2 className="text-lg font-bold">{selectedChat.profileName}</h2>
                        </div>
                        <ScrollArea className="flex-1 p-3" ref={scrollAreaRef}>
                            <div className="space-y-4">
                                <Alert className="mb-4 bg-secondary/50 border-secondary text-xs">
                                    <Info className="h-4 w-4" />
                                    <AlertTitle className="text-sm">Assistente de Agendamento</AlertTitle>
                                    <AlertDescription>
                                        {selectedChat.profileName} deixou respostas prontas para facilitar a marcação do encontro.
                                    </AlertDescription>
                                </Alert>
                                
                                {messages.map((msg, idx) => {
                                    const isLastMessage = idx === messages.length - 1;
                                    const showOptions = isLastMessage && msg.senderId !== user?.uid && msg.options && msg.options.length > 0 && !isReplying;

                                    return (
                                        <div key={msg.id} className={`flex flex-col gap-1 w-full animate-fadeIn ${msg.senderId === user?.uid ? 'items-end' : 'items-start'}`}>
                                            <div className={`flex items-end gap-2 max-w-[85%] ${msg.senderId === user?.uid ? 'flex-row-reverse' : 'flex-row'}`}>
                                                {msg.senderId !== user?.uid && (
                                                    <Avatar className="h-6 w-6">
                                                        <AvatarImage src={selectedChat.profilePhoto} />
                                                        <AvatarFallback>{selectedChat.profileName ? selectedChat.profileName[0] : 'P'}</AvatarFallback>
                                                    </Avatar>
                                                )}
                                                <div className={`text-sm p-2 px-3 rounded-2xl ${msg.senderId === user?.uid ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-secondary rounded-bl-none'}`}>
                                                    <p className="whitespace-pre-wrap">{msg.text}</p>
                                                </div>
                                            </div>

                                            {showOptions && (
                                                <div className="flex flex-wrap gap-2 pt-2" style={{ marginLeft: '32px' }}>
                                                    {msg.options!.map((opt, index) => (
                                                        <Button 
                                                            key={index}
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-auto text-xs whitespace-normal transition-transform active:scale-95"
                                                            onClick={() => handleUserChoice(opt.text, opt.nextStep)}
                                                        >
                                                            {opt.text}
                                                        </Button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}


                                {isReplying && (
                                     <div className="flex items-end gap-2 justify-start animate-fadeIn">
                                         <Avatar className="h-6 w-6">
                                            <AvatarImage src={selectedChat.profilePhoto} />
                                            <AvatarFallback>{selectedChat.profileName ? selectedChat.profileName[0] : 'P'}</AvatarFallback>
                                        </Avatar>
                                        <div className="max-w-xs lg:max-w-md p-3 rounded-2xl bg-secondary rounded-bl-none">
                                            <div className="flex items-center gap-2">
                                                <span className="h-1.5 w-1.5 bg-muted-foreground rounded-full animate-pulse delay-75"></span>
                                                <span className="h-1.5 w-1.5 bg-muted-foreground rounded-full animate-pulse delay-150"></span>
                                                <span className="h-1.5 w-1.5 bg-muted-foreground rounded-full animate-pulse delay-300"></span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                         <div className="p-2 border-t bg-background flex-shrink-0">
                            <div className="text-center text-muted-foreground text-xs">
                                {isReplying ? `${selectedChat.profileName} está digitando...` : 'Selecione uma opção para continuar.'}
                            </div>
                        </div>
                    </>
                ) : (
                     <div className="hidden md:flex flex-1 items-center justify-center text-muted-foreground">
                        <p>Selecione uma conversa para começar.</p>
                    </div>
                )}
            </div>
        </main>
    )
}

    