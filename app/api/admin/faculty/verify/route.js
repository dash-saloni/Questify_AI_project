import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function PUT(request) {
    try {
        const { facultyCode, verified } = await request.json();

        if (!facultyCode === undefined || verified === undefined) {
            return NextResponse.json(
                { message: "Faculty code and verification status are required" },
                { status: 400 }
            );
        }

        // Toggle verification
        const newStatus = !!verified;

        console.log(`Updating faculty ${facultyCode} verification status to ${newStatus}`);

        const [result] = await db.execute(
            "UPDATE User SET verified = ? WHERE facultyCode = ? AND role = 'faculty'",
            [newStatus ? 1 : 0, facultyCode]
        );

        if (result.affectedRows === 0) {
            return NextResponse.json(
                { message: "Faculty not found or no change made" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: `now , the faculty can login`,
            verified: newStatus
        });
    } catch (error) {
        console.error("Faculty verification update error:", error);
        return NextResponse.json(
            { message: "An error occurred while updating verification: " + error.message },
            { status: 500 }
        );
    }
}
