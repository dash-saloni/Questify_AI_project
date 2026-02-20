import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import db from "@/lib/db";

import { jwtVerify } from "jose";

export async function GET(req) {
    try {
        const authHeader = req.headers.get("authorization");
        const token = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;

        let userId = null;
        if (token) {
            try {
                const secret = new TextEncoder().encode(process.env.JWT_SECRET || "default_secret_if_not_set");
                const { payload } = await jwtVerify(token, secret);
                userId = payload.userId;
            } catch (err) {
                console.error("JWT Verify Error in History API:", err);
            }
        }

        // Fallback or explicit override if strictly necessary, but prefer token
        if (!userId) {
            const { searchParams } = new URL(req.url);
            userId = searchParams.get("userId")?.toLowerCase().trim();
        }

        if (!userId) {
            return NextResponse.json({ error: "Authentication required" }, { status: 401 });
        }

        console.log(`GET /api/history: Fetching for user ${userId}`);
        let formattedPapers = [];
        try {
            console.log("Attempting to fetch history via Prisma...");
            const papers = await prisma.questionPaper.findMany({
                where: { userId: userId },
                include: {
                    sections: {
                        include: {
                            questions: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: "desc",
                },
            });

            console.log(`Prisma found ${papers.length} papers`);
            // Map DB structure to frontend expected structure
            formattedPapers = papers.map((paper) => ({
                id: paper.id,
                courseName: paper.subject,
                subjectId: paper.subjectCode || "N/A",
                examType: paper.examType,
                totalMarks: paper.totalMarks,
                duration: paper.duration,
                generatedAt: paper.createdAt,
                questions: (paper.sections || []).flatMap((section) =>
                    (section.questions || []).map((q) => ({
                        id: q.id,
                        text: q.text,
                        marks: q.marks,
                        type: q.type,
                        sectionName: section.name,
                        questionIndex: q.questionIndex,
                        includeOptions: q.includeOptions,
                        optionStyle: q.optionStyle
                    }))
                ),
            }));
            console.log("History fetch via Prisma successful.");
        } catch (prismaError) {
            console.error("Prisma history fetch failed, falling back to mysql2:", prismaError.message);

            // Raw SQL fallback - Join papers, sections, questions
            const [rows] = await db.execute(`
                SELECT 
                    qp.id as paperId, qp.subject, qp.subjectCode, qp.examType, qp.totalMarks, qp.duration, qp.createdAt,
                    s.id as sectionId, s.name as sectionName,
                    q.id as questionId, q.text, q.marks, q.type, q.questionIndex, q.includeOptions, q.optionStyle
                FROM QuestionPaper qp
                LEFT JOIN Section s ON qp.id = s.questionPaperId
                LEFT JOIN Question q ON s.id = q.sectionId
                WHERE qp.userId = ?
                ORDER BY qp.createdAt DESC, q.questionIndex ASC
            `, [userId]);

            console.log(`mysql2 found ${rows.length} rows`);
            // Reconstruct the nested structure from flat rows
            const papersMap = new Map();
            rows.forEach(row => {
                if (!papersMap.has(row.paperId)) {
                    papersMap.set(row.paperId, {
                        id: row.paperId,
                        courseName: row.subject,
                        subjectId: row.subjectCode || "N/A",
                        examType: row.examType,
                        totalMarks: row.totalMarks,
                        duration: row.duration,
                        generatedAt: row.createdAt,
                        questions: []
                    });
                }
                const paper = papersMap.get(row.paperId);
                if (row.questionId) {
                    paper.questions.push({
                        id: row.questionId,
                        text: row.text,
                        marks: row.marks,
                        type: row.type,
                        sectionName: row.sectionName,
                        questionIndex: row.questionIndex,
                        includeOptions: !!row.includeOptions,
                        optionStyle: row.optionStyle
                    });
                }
            });
            formattedPapers = Array.from(papersMap.values());
            console.log(`mysql2 mapped to ${formattedPapers.length} papers`);
            console.log("History fetch via mysql2 successful.");
        }

        return NextResponse.json(formattedPapers);
    } catch (error) {
        console.error("History Fetch Error:", error);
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

        try {
            console.log(`Attempting to delete paper ${paperId} via Prisma...`);
            await prisma.questionPaper.delete({
                where: { id: paperId },
            });
            console.log("Paper deleted via Prisma successful.");
        } catch (prismaError) {
            console.error("Prisma history delete failed, falling back to mysql2:", prismaError.message);
            // Even if DB doesn't have cascade, we can try. 
            // In schema.prisma we have Cascade, so a single DELETE should work.
            await db.execute("DELETE FROM QuestionPaper WHERE id = ?", [paperId]);
            console.log("Paper deleted via mysql2 successful.");
        }

        return NextResponse.json({ message: "Paper deleted successfully" });
    } catch (error) {
        console.error("History Delete Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error", details: error.message },
            { status: 500 }
        );
    }
}
