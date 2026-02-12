"use client";

import { useSession, signOut } from "next-auth/react";
import { Plus, MessageSquare, LogOut, User as UserIcon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "next/navigation";

interface Conversation {
    id: string;
    title: string;
}

export default function Sidebar({ conversations }: { conversations: Conversation[] }) {
    const { data: session } = useSession();
    const { theme } = useTheme();
    const router = useRouter();

    const handleNewChat = () => {
        // Logic to create a new conversation and redirect
        router.push("/chat");
    };

    return (
        <aside className="w-72 h-screen flex flex-col bg-white border-r border-slate-200">
            <div className="p-4">
                <button
                    onClick={handleNewChat}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all text-sm font-medium"
                >
                    <Plus size={18} />
                    Nou xat
                </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-2 space-y-1">
                {conversations.map((conv) => (
                    <button
                        key={conv.id}
                        onClick={() => router.push(`/chat/${conv.id}`)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-600 rounded-lg hover:bg-slate-50 transition-all group"
                    >
                        <MessageSquare size={16} className="text-slate-400 group-hover:text-slate-600" />
                        <span className="truncate">{conv.title}</span>
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-100 flex flex-col gap-2">
                <div className="flex items-center gap-3 px-2 py-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: "var(--primary)" }}>
                        <UserIcon size={16} />
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-medium text-slate-900 truncate">{session?.user?.name || "Usuari"}</p>
                        <p className="text-xs text-slate-500 truncate">{session?.user?.email}</p>
                    </div>
                </div>

                <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 rounded-lg hover:bg-red-50 transition-all"
                >
                    <LogOut size={16} />
                    Tancar sessió
                </button>
            </div>
        </aside>
    );
}
