'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { db } from "@/lib/firebase";
import { ref, onValue, off, push, set, update, get } from "firebase/database";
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

    useEffect(() => {
        if (user) {
            const appointmentsRef = ref(db, `appointments/${user.uid}`);
            const unsubscribe = onValue(appointmentsRef, (snapshot) => {
                const data = snapshot.val();
                if (data) {
                    const appointmentsList: Appointment[] = Object.entries(data).map(([key, value]: [string, any]) => ({
                        id: key,
                        ...value,
                    }));
                    setAppointments(appointmentsList);
                    if (!selectedChat && appointmentsList.length > 0) {
                        setSelectedChat(appointmentsList[0]);
                    } else if (selectedChat) {
                        // Update selected chat if it's in the new list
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
    }, [user, selectedChat]);
    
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
                behavior: 'auto',
            });
        }
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !selectedChat || !newMessage.trim()) return;
    
        const chatId = [user.uid, selectedChat.profileId].sort().join('_');
        const messagesRef = ref(db, `messages/${chatId}`);
        const newMessageRef = push(messagesRef);
    
        const messageData = {
            text: newMessage,
            senderId: user.uid,
            receiverId: selectedChat.profileId,
            timestamp: Date.now(),
        };
    
        try {
            await set(newMessageRef, messageData);
            setNewMessage('');

            // Check if it is the first message from the user to trigger auto-reply
            const snapshot = await get(messagesRef);
            const messagesData = snapshot.val();
            const userMessagesCount = Object.values(messagesData || {}).filter((msg: any) => msg.senderId === user.uid).length;

            if (userMessagesCount === 1) {
                // Auto-reply logic
                setTimeout(async () => {
                    const reply1Ref = push(messagesRef);
                    const reply1Data = {
                        text: "Oii amor",
                        senderId: selectedChat.profileId,
                        receiverId: user.uid,
                        timestamp: Date.now() + 1000,
                    };
                    await set(reply1Ref, reply1Data);
                    await updateLastMessage(user.uid, selectedChat, "Oii amor");
    
                    setTimeout(async () => {
                        const reply2Ref = push(messagesRef);
                        const reply2Data = {
                            text: "Estou ansiosa para nosso encontro, que hrs voce vai querer?",
                            senderId: selectedChat.profileId,
                            receiverId: user.uid,
                            timestamp: Date.now() + 2000,
                        };
                        await set(reply2Ref, reply2Data);
                        await updateLastMessage(user.uid, selectedChat, "Estou ansiosa para nosso encontro, que hrs voce vai querer?");
                    }, 1500); // 1.5 second delay for the second message
                }, 1000); // 1 second delay for the first reply
            } else {
                 await updateLastMessage(user.uid, selectedChat, newMessage);
            }
    
        } catch (error) {
            console.error("Error sending message:", error);
        }
    };

    const updateLastMessage = async (userId: string, chat: Appointment, lastMessage: string) => {
        // Update last message for both users in appointments
        const currentUserAppointmentRef = ref(db, `appointments/${userId}/${chat.id}`);
        await update(currentUserAppointmentRef, { lastMessage });
    
        // This assumes the other user's appointment ID is the current user's UID.
        // It's better to fetch user's display name and photo to create the appointment for the other user.
        const otherUserAppointmentRef = ref(db, `appointments/${chat.profileId}/${userId}`);
        const otherUserAppointmentData = {
            id: userId,
            profileId: userId,
            profileName: "Meu Perfil", // In a real app, you would fetch current user's name
            profilePhoto: user?.photoURL || "https://placehold.co/100x100.png",
            lastMessage: lastMessage,
        };
        await set(otherUserAppointmentRef, otherUserAppointmentData);
    }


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
                                    <AvatarFallback>{appt.profileName[0]}</AvatarFallback>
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
                                <AvatarFallback>{selectedChat.profileName[0]}</AvatarFallback>
                            </Avatar>
                            <h2 className="text-xl font-bold">{selectedChat.profileName}</h2>
                        </div>
                        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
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
                                />
                                <Button type="submit" size="icon" className="bg-primary hover:bg-primary/90">
                                    <Send className="h-5 w-5" />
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

    