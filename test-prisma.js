const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function test() {
    try {
        console.log("Attempting to connect to Prisma...");
        await prisma.$connect();
        console.log("Successfully connected!");
        const users = await prisma.user.findMany();
        console.log("Users:", users);
    } catch (err) {
        console.error("Prisma runtime error:", err);
    } finally {
        await prisma.$disconnect();
    }
}

test();
