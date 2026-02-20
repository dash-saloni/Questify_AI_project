import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { SignJWT } from "jose";

export async function POST(request) {
    try {
        const { email, password, name, mobile, facultyCode, role, idProofUrl } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { message: "Email and password are required" },
                { status: 400 }
            );
        }

        // Check if user exists using direct mysql2
        const [existingRows] = await db.execute(
            "SELECT facultyCode FROM User WHERE email = ? LIMIT 1",
            [email]
        );

        if (existingRows.length > 0) {
            return NextResponse.json(
                { message: "User already exists" },
                { status: 400 }
            );
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user using direct mysql2
        const userRole = role || "faculty";
        const code = facultyCode || crypto.randomUUID();

        await db.execute(
            "INSERT INTO User (facultyCode, email, password, name, mobile, role, idProofUrl, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())",
            [code, email, hashedPassword, name || null, mobile || null, userRole, idProofUrl || null]
        );

        // Fetch the created user to return it
        const [newRows] = await db.execute(
            "SELECT * FROM User WHERE facultyCode = ?",
            [code]
        );
        const user = newRows[0];

        // Generate JWT
        const secret = new TextEncoder().encode(
            process.env.JWT_SECRET || "default_secret_if_not_set"
        );

        const token = await new SignJWT({
            userId: user.facultyCode,
            email: user.email,
            role: user.role
        })
            .setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setExpirationTime('24h')
            .sign(secret);

        // Remove password from response
        const { password: _, ...userWithoutPassword } = user;
        const userWithId = { ...userWithoutPassword, id: user.facultyCode };

        return NextResponse.json(
            {
                message: "User created successfully",
                user: userWithId,
                token: token
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Registration error:", error);
        return NextResponse.json(
            { message: "An error occurred during registration: " + error.message },
            { status: 500 }
        );
    }
}
