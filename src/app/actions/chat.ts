import { model } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";

export async function sendMessage(conversationId: string, content: string) {
    // 1. Validate user session (Placeholder - logic would go here)
    // const session = await getServerSession(authOptions);
    // if (!session) throw new Error("Unauthorized");

    // 2. Fetch message history
    const history = await prisma.message.findMany({
        where: { conversationId },
        orderBy: { createdAt: "asc" },
    });

    // 3. Prepare Gemini chat
    const chat = model.startChat({
        history: history.map((msg: { role: string; content: string }) => ({
            role: msg.role === "user" ? "user" : "model",
            parts: [{ text: msg.content }],
        })),
    });

    // 4. Send message and get response
    const result = await chat.sendMessage(content);
    const responseText = result.response.text();

    // 5. Save messages to database
    await prisma.message.createMany({
        data: [
            { conversationId, role: "user", content },
            { conversationId, role: "assistant", content: responseText },
        ],
    });

    // 6. Update conversation timestamp
    await prisma.conversation.update({
        where: { id: conversationId },
        data: { updatedAt: new Date() },
    });

    return responseText;
}

