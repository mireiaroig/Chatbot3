import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Sidebar from "@/components/Sidebar";
import ChatMain from "@/components/ChatMain";
import { redirect } from "next/navigation";

export default async function ChatPage() {
    const session = await getServerSession(authOptions);
    if (!session) redirect("/login");

    const conversations = await prisma.conversation.findMany({
        where: { userId: session.user.id },
        orderBy: { updatedAt: "desc" },
        select: { id: true, title: true },
    });

    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar conversations={conversations} />
            <main className="flex-1 flex flex-col min-w-0 bg-white">
                <ChatMain />
            </main>
        </div>
    );
}
