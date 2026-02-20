import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import { join } from "path";
import { mkdir } from "fs/promises";

export async function POST(request) {
    try {
        const formData = await request.formData();
        const file = formData.get("file");

        if (!file) {
            return NextResponse.json(
                { message: "No file uploaded" },
                { status: 400 }
            );
        }

        // Validate file type
        if (file.type !== "application/pdf") {
            return NextResponse.json(
                { message: "Only PDF files are allowed" },
                { status: 400 }
            );
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Create directory if it doesn't exist
        const uploadDir = join(process.cwd(), "public", "uploads", "id_proofs");
        try {
            await mkdir(uploadDir, { recursive: true });
        } catch (err) {
            // Directory might already exist
        }

        // Generate unique filename
        const filename = `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
        const path = join(uploadDir, filename);

        await writeFile(path, buffer);
        console.log(`File uploaded to: ${path}`);

        const publicUrl = `/uploads/id_proofs/${filename}`;

        return NextResponse.json({
            message: "File uploaded successfully",
            url: publicUrl
        });
    } catch (error) {
        console.error("Upload API Error:", error);
        return NextResponse.json(
            { message: "An error occurred during upload: " + error.message },
            { status: 500 }
        );
    }
}
