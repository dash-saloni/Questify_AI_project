import { NextResponse } from "next/server";
import db from "@/lib/db";
import { jwtVerify } from "jose";

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    let userId = searchParams.get("userId");

    // If no userId provided, try to get it from Authorization header (Bearer token)
    if (!userId) {
        try {
            const authHeader = request.headers.get("authorization");
            const token = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;

            if (token) {
                const secret = new TextEncoder().encode(process.env.JWT_SECRET || "default_secret_if_not_set");
                const { payload } = await jwtVerify(token, secret);
                userId = payload.userId;
            }
        } catch (error) {
            console.error("Profile API Token Verification Error:", error);
        }
    }

    if (!userId) {
        return NextResponse.json({ message: "Authentication required" }, { status: 401 });
    }

    try {
        // Fetch user basic info
        const userQuery = `SELECT facultyCode, email, name, mobile, role, idProofUrl, createdAt, verified FROM User WHERE facultyCode = ?`;
        const [userRows] = await db.execute(userQuery, [userId]);

        if (userRows.length === 0) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const user = userRows[0];

        // Fetch metrics: Total papers and total questions
        const metricsQuery = `
            SELECT 
                COUNT(DISTINCT qp.id) as paperCount,
                COALESCE(SUM(q_count.q_total), 0) as questionCount
            FROM QuestionPaper qp
            LEFT JOIN (
                SELECT questionPaperId, COUNT(*) as q_total
                FROM Section s
                JOIN Question q ON s.id = q.sectionId
                GROUP BY questionPaperId
            ) q_count ON qp.id = q_count.questionPaperId
            WHERE qp.userId = ?
        `;
        const [metricsRows] = await db.execute(metricsQuery, [userId]);
        const metrics = metricsRows[0];

        return NextResponse.json({
            ...user,
            totalPapers: metrics.paperCount,
            totalQuestions: metrics.questionCount
        });
    } catch (error) {
        console.error("Profile GET API Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}

export async function PUT(request) {
    try {
        const body = await request.json();
        const { facultyCode, name, email, mobile, idProofUrl, password } = body;

        if (!facultyCode) {
            return NextResponse.json({ message: "Faculty code is required" }, { status: 400 });
        }

        let updateQuery = `
            UPDATE User 
            SET name = ?, email = ?, mobile = ?, idProofUrl = ?, updatedAt = NOW()
        `;
        let queryParams = [name, email, mobile, idProofUrl || null];

        // If password is provided, hash it and include in update
        if (password && password.trim() !== "") {
            const bcrypt = await import("bcryptjs");
            const hashedPassword = await bcrypt.default.hash(password, 12);
            updateQuery += `, password = ? `;
            queryParams.push(hashedPassword);
        }

        updateQuery += ` WHERE facultyCode = ?`;
        queryParams.push(facultyCode);

        await db.execute(updateQuery, queryParams);

        return NextResponse.json({ message: "Profile updated successfully" });
    } catch (error) {
        console.error("Profile PUT API Error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
