import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Sidebar from "@/components/Sidebar";
import ChatMain from "@/components/ChatMain";
import { redirect, notFound } from "next/navigation";

export default async function ChatDetailPage(props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    const session = await getServerSession(authOptions);
    if (!session) redirect("/login");

    const conversations = await prisma.conversation.findMany({
        where: { userId: session.user.id },
        orderBy: { updatedAt: "desc" },
        select: { id: true, title: true },
    });

    const currentChat = await prisma.conversation.findUnique({
        where: { id: id },
        include: {
            messages: {
                orderBy: { createdAt: "asc" },
            },
        },
    });

    if (!currentChat || currentChat.userId !== session.user.id) {
        notFound();
    }

    const initialMessages = currentChat.messages.map(m => ({
        role: m.role as "user" | "assistant",
        content: m.content
    }));

    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar conversations={conversations} />
            <main className="flex-1 flex flex-col min-w-0 bg-white">
                <ChatMain initialMessages={initialMessages} conversationId={id} />
            </main>
        </div>
    );
}

