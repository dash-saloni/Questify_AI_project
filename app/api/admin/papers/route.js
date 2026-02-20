import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const paperId = searchParams.get("id");

        if (paperId) {
            // Fetch single paper with full details
            const query = `
                SELECT 
                    qp.id as paperId, qp.subject, qp.subjectCode, qp.examType, qp.totalMarks, qp.duration, qp.createdAt,
                    s.id as sectionId, s.name as sectionName,
                    q.id as questionId, q.text, q.marks, q.type, q.questionIndex
                FROM QuestionPaper qp
                LEFT JOIN Section s ON qp.id = s.questionPaperId
                LEFT JOIN Question q ON s.id = q.sectionId
                WHERE qp.id = ?
                ORDER BY q.questionIndex ASC
            `;
            const [rows] = await db.execute(query, [paperId]);

            if (rows.length === 0) {
                return NextResponse.json({ error: "Paper not found" }, { status: 404 });
            }

            // Reconstruct nested structure
            const paper = {
                id: rows[0].paperId,
                subject: rows[0].subject,
                subjectCode: rows[0].subjectCode,
                examType: rows[0].examType,
                totalMarks: rows[0].totalMarks,
                duration: rows[0].duration,
                createdAt: rows[0].createdAt,
                questions: rows.filter(r => r.questionId).map(r => ({
                    text: r.text,
                    marks: r.marks,
                    sectionName: r.sectionName
                }))
            };
            return NextResponse.json(paper);
        }

        const query = `
            SELECT 
                qp.id, 
                qp.subject, 
                qp.subjectCode, 
                qp.examType, 
                qp.totalMarks, 
                qp.duration, 
                qp.createdAt, 
                u.name as userName, 
                u.email as userEmail 
            FROM QuestionPaper qp 
            LEFT JOIN User u ON qp.userId = u.facultyCode 
            ORDER BY qp.createdAt DESC
        `;

        const [rows] = await db.execute(query);

        const formattedPapers = rows.map(paper => ({
            id: paper.id,
            subject: paper.subject,
            subjectCode: paper.subjectCode || "N/A",
            examType: paper.examType,
            totalMarks: paper.totalMarks,
            duration: paper.duration,
            createdAt: paper.createdAt,
            userName: paper.userName || paper.userEmail || "Unknown User"
        }));

        return NextResponse.json(formattedPapers);
    } catch (error) {
        console.error("Admin Papers Fetch Error (SQL):", error);
        return NextResponse.json(
            { error: "Internal Server Error", details: error.message },
            { status: 500 }
        );
    }
}

export async function DELETE(req) {
    try {
        const { searchParams } = new URL(req.url);
        const paperId = searchParams.get("id");

        if (!paperId) {
            return NextResponse.json({ error: "PaperId is required" }, { status: 400 });
        }

        // Deleting from QuestionPaper should cascade to Sections and Questions due to DB constraints
        await db.execute("DELETE FROM QuestionPaper WHERE id = ?", [paperId]);

        return NextResponse.json({ message: "Paper deleted successfully" });
    } catch (error) {
        console.error("Admin Paper Delete Error (SQL):", error);
        return NextResponse.json(
            { error: "Internal Server Error", details: error.message },
            { status: 500 }
        );
    }
}
