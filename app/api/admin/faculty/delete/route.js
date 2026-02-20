import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function DELETE(request) {
    try {
        const { facultyCode } = await request.json();

        if (!facultyCode) {
            return NextResponse.json(
                { message: "Faculty code is required" },
                { status: 400 }
            );
        }

        console.log(`Attempting to delete faculty: ${facultyCode}`);

        // Start a transaction as we need to delete multiple related items
        const connection = await db.getConnection();
        await connection.beginTransaction();

        try {
            // 1. Get all papers for this user to delete their sections/questions if not handled by Cascade
            // Looking at the schema, QuestionPaper -> Section and Section -> Question have onDelete: Cascade.
            // However, User -> QuestionPaper does not seem to have the Cascade constraint in the DB if created with raw SQL or older schema.
            // Let's perform a manual cleanup of QuestionPapers just to be safe.

            // Note: Section and Question have onDelete: Cascade in Prisma schema. 
            // If the database was synced with Prisma, deleting QuestionPaper will delete Sections and Questions.

            // Delete QuestionPapers (which should cascade to Sections and Questions in a healthy Prisma-synced DB)
            await connection.execute(
                "DELETE FROM QuestionPaper WHERE userId = ?",
                [facultyCode]
            );

            // 2. Finally delete the User
            const [result] = await connection.execute(
                "DELETE FROM User WHERE facultyCode = ? AND role = 'faculty'",
                [facultyCode]
            );

            if (result.affectedRows === 0) {
                await connection.rollback();
                return NextResponse.json(
                    { message: "Faculty not found" },
                    { status: 404 }
                );
            }

            await connection.commit();
            console.log(`Successfully deleted faculty: ${facultyCode}`);

            return NextResponse.json({
                message: "Faculty and all associated data deleted successfully"
            });
        } catch (innerError) {
            await connection.rollback();
            throw innerError;
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error("Faculty deletion error:", error);
        return NextResponse.json(
            { message: "An error occurred while deleting faculty: " + error.message },
            { status: 500 }
        );
    }
}
