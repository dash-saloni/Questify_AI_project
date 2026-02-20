import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function PUT(request) {
    try {
        const { facultyCode, status } = await request.json();

        if (!facultyCode || !status) {
            return NextResponse.json(
                { message: "Faculty code and status are required" },
                { status: 400 }
            );
        }

        // Validate status value
        const newStatus = status === "active" ? "active" : "suspended";

        console.log(`Updating faculty ${facultyCode} status to ${newStatus}`);

        const [result] = await db.execute(
            "UPDATE User SET status = ? WHERE facultyCode = ? AND role = 'faculty'",
            [newStatus, facultyCode]
        );

        if (result.affectedRows === 0) {
            return NextResponse.json(
                { message: "Faculty not found or no change made" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            message: `Faculty status updated to ${newStatus}`,
            status: newStatus
        });
    } catch (error) {
        console.error("Faculty status update error:", error);
        return NextResponse.json(
            { message: "An error occurred while updating status: " + error.message },
            { status: 500 }
        );
    }
}
