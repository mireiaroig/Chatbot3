"use server";

import { model } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function sendMessage(conversationId: string, content: string) {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
        throw new Error("No s'ha trobat email a la sessió. Torna a fer login.");
    }

    // Busquem l'usuari per email si l'id no ve a la sessió (fallback actiu)
    const dbUser = await prisma.user.findUnique({
        where: { email: session.user.email }
    });

    if (!dbUser) {
        throw new Error("Usuari no trobat a la base de dades.");
    }

    const userId = dbUser.id;
    let chatId = conversationId;

    if (chatId === "new") {
        const newConv = await prisma.conversation.create({
            data: {
                userId: userId,
                title: content.substring(0, 30) + (content.length > 30 ? "..." : ""),
            },
        });
        chatId = newConv.id;
    }

    // 3. Fetch message history
    const history = await prisma.message.findMany({
        where: { conversationId: chatId },
        orderBy: { createdAt: "asc" },
    });

    // 4. Prepare Gemini chat
    const chat = model.startChat({
        history: history.map((msg: { role: string; content: string }) => ({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.content }],
        })),
    });

    // 5. Send message and get response
    const result = await chat.sendMessage(content);
    const responseText = result.response.text();

    // 6. Save messages to database (SQLite compatibility: individual create)
    await prisma.message.create({
        data: { conversationId: chatId, role: "user", content },
    });

    await prisma.message.create({
        data: { conversationId: chatId, role: "assistant", content: responseText },
    });

    // 7. Update conversation timestamp
    await prisma.conversation.update({
        where: { id: chatId },
        data: { updatedAt: new Date() },
    });

    return responseText;
}

