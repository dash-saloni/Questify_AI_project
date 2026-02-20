import { NextResponse } from "next/server";
import db from "@/lib/db";

import { jwtVerify } from "jose";

export async function GET(req) {
    try {
        const authHeader = req.headers.get("authorization");
        const token = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;

        if (!token) {
            return NextResponse.json({ message: "Authentication required" }, { status: 401 });
        }

        const secret = new TextEncoder().encode(process.env.JWT_SECRET || "default_secret_if_not_set");
        const { payload } = await jwtVerify(token, secret);

        if (payload.role !== "admin") {
            return NextResponse.json({ message: "Forbidden: Admin access only" }, { status: 403 });
        }
        const startTime = Date.now();

        // Fetch total users
        let userCount = [{ count: 0 }];
        try {
            [userCount] = await db.execute("SELECT COUNT(*) as count FROM User");
        } catch (e) { console.error("Error fetching user count:", e); }

        // Fetch total faculty
        let facultyCount = [{ count: 0 }];
        try {
            [facultyCount] = await db.execute("SELECT COUNT(*) as count FROM User WHERE role = 'faculty'");
        } catch (e) { console.error("Error fetching faculty count:", e); }

        // Fetch total papers
        let paperCount = [{ count: 0 }];
        try {
            [paperCount] = await db.execute("SELECT COUNT(*) as count FROM QuestionPaper");
        } catch (e) { console.error("Error fetching paper count:", e); }

        // Fetch total questions
        let questionCount = [{ count: 0 }];
        try {
            [questionCount] = await db.execute("SELECT COUNT(*) as count FROM Question");
        } catch (e) { console.error("Error fetching question count:", e); }

        // Fetch Real Database Size
        let displaySize = "0 KB";
        let sizeKB = 0;
        try {
            const [dbStats] = await db.execute(`
                SELECT SUM(data_length + index_length) / 1024 as size_kb 
                FROM information_schema.TABLES 
                WHERE table_schema = DATABASE()
            `);
            sizeKB = parseFloat(dbStats[0]?.size_kb || 0);
            const sizeMB = (sizeKB / 1024).toFixed(2);
            displaySize = sizeKB < 1024 ? `${sizeKB.toFixed(2)} KB` : `${sizeMB} MB`;
        } catch (e) { console.error("Error fetching DB size:", e); }

        // Fetch System Settings for Quota
        let quotaMB = 100;
        try {
            const [settingsRows] = await db.execute("SELECT storageQuota FROM SystemSettings WHERE id = 1 LIMIT 1");
            quotaMB = settingsRows[0]?.storageQuota || 100;
        } catch (e) { console.error("Error fetching quota:", e); }
        const quotaKB = quotaMB * 1024;

        // Fetch Recent Activities
        let activities = [];
        try {
            // 1. Latest Papers
            const [recentPapers] = await db.execute(`
                SELECT 
                    p.id, 
                    p.subjectCode, 
                    p.subject, 
                    p.createdAt, 
                    u.name as userName,
                    'paper' as type
                FROM QuestionPaper p
                JOIN User u ON p.userId = u.facultyCode
                WHERE p.createdAt >= DATE_SUB(NOW(), INTERVAL 2 HOUR)
                ORDER BY p.createdAt DESC
                LIMIT 5
            `);

            // 2. Latest Faculty Registrations
            const [recentFaculty] = await db.execute(`
                SELECT 
                    facultyCode as id,
                    name as userName,
                    'faculty' as type,
                    createdAt
                FROM User
                WHERE role = 'faculty' 
                  AND createdAt >= DATE_SUB(NOW(), INTERVAL 2 HOUR)
                ORDER BY createdAt DESC
                LIMIT 5
            `);

            // Combine and sort
            activities = [...recentPapers, ...recentFaculty]
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, 5)
                .map(act => {
                    if (act.type === 'paper') {
                        return {
                            action: "Question Paper Generated",
                            by: act.userName || "Unknown Faculty",
                            course: act.subjectCode || act.subject || "N/A",
                            time: act.createdAt
                        };
                    } else {
                        return {
                            action: "New Teacher Registered",
                            by: "System Primary",
                            course: act.userName || "N/A",
                            time: act.createdAt
                        };
                    }
                });
        } catch (e) { console.error("Error fetching activities:", e); }

        const latency = Date.now() - startTime;

        return NextResponse.json({
            totalUsers: userCount[0].count,
            totalFaculty: facultyCount[0].count,
            totalPapers: paperCount[0].count,
            totalQuestions: questionCount[0].count,
            health: {
                status: "Operational",
                speed: `${latency}ms`,
                storage: `${displaySize} / ${quotaMB} MB`,
                storagePercent: Math.min(Math.round((sizeKB / quotaKB) * 100), 100)
            },
            activities,
            changes: {
                users: 0,
                faculty: 0,
                papers: 0
            }
        });
    } catch (error) {
        console.error("Admin Stats API Error:", error);
        return NextResponse.json(
            { message: "Failed to fetch admin stats" },
            { status: 500 }
        );
    }
}
