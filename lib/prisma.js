import { PrismaClient } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import mysql from 'mysql2'
import 'dotenv/config'

const prismaClientSingleton = () => {
    const connectionString = process.env.DATABASE_URL
    if (!connectionString) {
        throw new Error("DATABASE_URL is not defined in environment variables");
    }

    // Standard pool setup - mysql2 URI parsing handles the encoded %40 correctly
    const pool = mysql.createPool(connectionString)
    const adapter = new PrismaMariaDb(pool)

    return new PrismaClient({ adapter })
}

const globalForPrisma = globalThis

const prisma = globalForPrisma.prisma ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
