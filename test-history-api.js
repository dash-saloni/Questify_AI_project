const { PrismaClient } = require('@prisma/client')
const { PrismaMariaDb } = require('@prisma/adapter-mariadb')
const mysql = require('mysql2')

async function main() {
    console.log("Debugging Prisma with auto-encoded URL...");
    const connectionString = process.env.DATABASE_URL;

    const url = new URL(connectionString);
    // Ensure password is encoded
    url.password = encodeURIComponent(decodeURIComponent(url.password));
    const encodedUrl = url.toString();

    console.log("Encoded URL:", encodedUrl.replace(/:.*@/, ":***@"));

    const prisma = new PrismaClient({
        datasources: {
            db: {
                url: encodedUrl
            }
        }
    });

    try {
        const userId = "104eb856-d86f-4731-8784-f5fcd4ac6541";
        console.log(`Fetching papers for user: ${userId}`);

        const papers = await prisma.questionPaper.findMany({
            where: { userId: userId },
        });

        console.log(`Papers found: ${papers.length}`);
    } catch (error) {
        console.error("PRISMA ENCODED URL TEST FAILED:");
        console.error(error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
