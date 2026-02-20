const mysql = require('mysql2/promise');
require('dotenv').config();

async function main() {
    console.log("Checking QuestionPaper data...");
    const connection = await mysql.createConnection(process.env.DATABASE_URL);

    try {
        const [papers] = await connection.execute("SELECT * FROM QuestionPaper LIMIT 10");
        console.log(`Total papers found: ${papers.length}`);
        if (papers.length > 0) {
            console.log("Details of first paper:", JSON.stringify(papers[0], null, 2));
        }

        const [users] = await connection.execute("SELECT facultyCode, name, email FROM User LIMIT 5");
        console.log("Sample users:", JSON.stringify(users, null, 2));

        // Check the join
        const [joined] = await connection.execute(`
            SELECT qp.id, qp.subject, u.facultyCode, u.name 
            FROM QuestionPaper qp 
            LEFT JOIN User u ON qp.userId = u.facultyCode 
            LIMIT 5
        `);
        console.log("Joined data sample:", JSON.stringify(joined, null, 2));

    } catch (e) {
        console.error("Query Failed:", e.message);
    } finally {
        await connection.end();
    }
}

main();
