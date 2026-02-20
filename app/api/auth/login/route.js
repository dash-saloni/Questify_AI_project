import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/lib/db";
import { SignJWT } from "jose";

export async function POST(request) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { message: "Email and password are required" },
                { status: 400 }
            );
        }

        // Find user using direct mysql2 query
        const [rows] = await db.execute(
            "SELECT * FROM User WHERE email = ? LIMIT 1",
            [email]
        );

        const user = rows[0];

        if (!user) {
            return NextResponse.json(
                { message: "Invalid credentials" },
                { status: 401 }
            );
        }

        // Check if user is suspended
        if (user.status === "suspended") {
            return NextResponse.json(
                { message: "Your account has been suspended. Please contact administrator." },
                { status: 403 }
            );
        }

        // Check if faculty is verified
        if (user.role === "faculty" && !user.verified) {
            return NextResponse.json(
                { message: "you are not verified by the admin yet , wait for them to verify" },
                { status: 403 }
            );
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return NextResponse.json(
                { message: "Invalid credentials" },
                { status: 401 }
            );
        }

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
                message: "Login successful",
                user: userWithId,
                token: token
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json(
            { message: "An error occurred during login: " + error.message },
            { status: 500 }
        );
    }
}
