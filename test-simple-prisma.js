const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

async function main() {
    console.log("Testing simple Prisma connection...");
    console.log("URL:", process.env.DATABASE_URL ? process.env.DATABASE_URL.replace(/:.*@/, ":***@") : "UNDEFINED");

    const prisma = new PrismaClient();
    try {
        const users = await prisma.user.findMany();
        console.log("Users found:", users.length);
    } catch (e) {
        console.error("Simple Prisma Test Failed:");
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
