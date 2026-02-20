import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
    try {
        // Fetch all faculty members with their paper counts
        const query = `
            SELECT
                u.facultyCode as id,
                u.name,
                u.email,
                u.mobile,
                u.createdAt as joinDate,
                u.status,
                u.verified,
                u.idProofUrl,
                COUNT(DISTINCT qp.id) as paperCount,
                SUM(q_count.q_total) as questionCount
            FROM User u
            LEFT JOIN QuestionPaper qp ON u.facultyCode = qp.userId
            LEFT JOIN (
                SELECT questionPaperId, COUNT(*) as q_total
                FROM Section s
                JOIN Question q ON s.id = q.sectionId
                GROUP BY questionPaperId
            ) q_count ON qp.id = q_count.questionPaperId
            WHERE u.role = 'faculty'
            GROUP BY u.facultyCode
            ORDER BY u.createdAt DESC
        `;

        const [rows] = await db.execute(query);

        // Map database fields to the frontend-expected format
        const facultyList = rows.map(faculty => ({
            id: faculty.id,
            name: faculty.name || faculty.email.split('@')[0],
            email: faculty.email,
            mobile: faculty.mobile || "N/A",
            papers: faculty.paperCount || 0,
            questions: faculty.questionCount || 0,
            status: faculty.status || "active",
            verified: !!faculty.verified,
            idProofUrl: faculty.idProofUrl,
            joinDate: faculty.joinDate
        }));

        return NextResponse.json(facultyList);
    } catch (error) {
        console.error("Admin Faculty API Error:", error);
        return NextResponse.json(
            { message: "Failed to fetch faculty list" },
            { status: 500 }
        );
    }
}
