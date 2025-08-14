
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Clock } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { db } from "@/lib/firebase";
import { ref, onValue, off, push, set, update, get, serverTimestamp } from "firebase/database";
import { useEffect, useState, useRef } from "react";
import Link from 'next/link';

interface Appointment {
    id: string;
    profileId: string;
    profileName: string;
    profilePhoto: string;
    lastMessage: string;
}

interface Message {
    id: string;
    text: string;
    senderId: string;
    timestamp: number;
}

export default function MessagesPage() {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [selectedChat, setSelectedChat] = useState<Appointment | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const [isSending, setIsSending] = useState(false);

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
    
    useEffect(() => {
        if (user && selectedChat) {
            const chatId = [user.uid, selectedChat.profileId].sort().join('_');
            const messagesRef = ref(db, `messages/${chatId}`);
            
            const unsubscribe = onValue(messagesRef, (snapshot) => {
                const data = snapshot.val();
                if (data) {
                    const messagesList: Message[] = Object.entries(data).map(([key, value]: [string, any]) => ({
                        id: key,
                        ...value,
                    })).sort((a, b) => a.timestamp - b.timestamp);
                    setMessages(messagesList);
                } else {
                    setMessages([]);
                }
            });

            return () => off(messagesRef, 'value', unsubscribe);
        } else {
            setMessages([]);
        }
    }, [user, selectedChat]);
    
     useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [messages]);

    const updateLastMessage = async (userId: string, otherUserId: string, lastMessage: string) => {
        const currentUserAppointmentRef = ref(db, `appointments/${userId}/${otherUserId}`);
        await update(currentUserAppointmentRef, { lastMessage });
    
        const otherUserAppointmentRef = ref(db, `appointments/${otherUserId}/${userId}`);
        await update(otherUserAppointmentRef, { lastMessage });
    }

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !selectedChat?.profileId || !newMessage.trim() || isSending) return;
        
        setIsSending(true);

        const chatId = [user.uid, selectedChat.profileId].sort().join('_');
        const messagesRef = ref(db, `messages/${chatId}`);
        const userMessagesSnapshot = await get(messagesRef);
        const isFirstMessage = !userMessagesSnapshot.exists();

        const messageData = {
            text: newMessage,
            senderId: user.uid,
            receiverId: selectedChat.profileId,
            timestamp: serverTimestamp(),
        };
    
        try {
            const newMessageRef = push(messagesRef);
            await set(newMessageRef, messageData);
            const messageToSend = newMessage;
            setNewMessage('');
            await updateLastMessage(user.uid, selectedChat.profileId, messageToSend);

             // Trigger auto-reply if it's the first message from the user in this chat
            if (isFirstMessage) {
                setTimeout(async () => {
                    const autoMessageText = `Oi, que bom que me chamou! Também estou ansiosa pelo nosso encontro. 😍 No momento estou um pouco ocupada, mas assim que chegar em casa te mando uma mensagem pra gente combinar tudo, ok? Beijos!`;
                    
                    const autoMessageRef = push(messagesRef);
                    await set(autoMessageRef, {
                        text: autoMessageText,
                        senderId: selectedChat.profileId,
                        receiverId: user.uid,
                        timestamp: serverTimestamp(),
                    });
    
                    await updateLastMessage(user.uid, selectedChat.profileId, autoMessageText);
                }, 60000); // 1 minuto de delay
            }

        } catch (error) {
            console.error("Error sending message:", error);
        } finally {
            setIsSending(false);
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
                             <div className="my-4 text-center">
                                <div className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground text-xs px-3 py-1">
                                    <Clock className="h-3 w-3" />
                                    Normalmente responde em algumas horas
                                </div>
                            </div>
                            <div className="space-y-4">
                                {messages.map(msg => (
                                    <div key={msg.id} className={`flex ${msg.senderId === user?.uid ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-xs lg:max-w-md p-3 rounded-2xl ${msg.senderId === user?.uid ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-secondary rounded-bl-none'}`}>
                                            <p>{msg.text}</p>
                                            <p className="text-xs opacity-70 mt-1 text-right">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                         <div className="p-4 border-t bg-secondary/50">
                            <form className="flex items-center gap-2" onSubmit={handleSendMessage}>
                                <Input 
                                    placeholder="Digite sua mensagem..." 
                                    className="flex-1 bg-background" 
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    disabled={isSending}
                                />
                                <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90" disabled={isSending || !newMessage.trim()}>
                                    {isSending ? <div className="h-5 w-5 border-2 border-t-transparent rounded-full animate-spin" /> : <Send className="h-5 w-5" />}
                                </Button>
                            </form>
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
