import mysql from 'mysql2/promise';

async function migrate() {
    const connection = await mysql.createConnection("mysql://root:Salonidash%402411@127.0.0.1:3306/mydb");

    try {
        console.log("Starting migration...");

        // 1. Add facultyCode and mobile columns
        console.log("Checking columns...");
        const [columns] = await connection.execute("SHOW COLUMNS FROM User");
        const columnNames = columns.map(c => c.Field);

        if (!columnNames.includes('facultyCode')) {
            console.log("Adding facultyCode...");
            await connection.execute("ALTER TABLE User ADD COLUMN facultyCode VARCHAR(255)");
        }
        if (!columnNames.includes('mobile')) {
            console.log("Adding mobile...");
            await connection.execute("ALTER TABLE User ADD COLUMN mobile VARCHAR(255)");
        }

        // 2. Set facultyCode for existing users
        console.log("Setting faculty codes...");
        // Handle Saloni Dash (be case insensitive)
        await connection.execute(
            "UPDATE User SET facultyCode = 'MCA001', mobile = '9876543210' WHERE LOWER(name) LIKE '%saloni dash%'"
        );
        // Handle Admin
        await connection.execute(
            "UPDATE User SET facultyCode = 'ADM001' WHERE role = 'admin' AND (facultyCode IS NULL OR facultyCode = '')"
        );
        // Handle other faculty
        const [users] = await connection.execute("SELECT id, name FROM User WHERE facultyCode IS NULL OR facultyCode = ''");
        for (let i = 0; i < users.length; i++) {
            const user = users[i];
            const code = `FAC${String(i + 2).padStart(3, '0')}`;
            await connection.execute("UPDATE User SET facultyCode = ? WHERE id = ?", [code, user.id]);
        }

        // 3. Drop Foreign Key constraint in QuestionPaper FIRST
        console.log("Dropping Foreign Key constraints...");
        const [constraints] = await connection.execute(`
            SELECT CONSTRAINT_NAME 
            FROM information_schema.KEY_COLUMN_USAGE 
            WHERE TABLE_NAME = 'QuestionPaper' AND COLUMN_NAME = 'userId' AND REFERENCED_TABLE_NAME = 'User'
        `);

        for (const c of constraints) {
            console.log(`Dropping constraint: ${c.CONSTRAINT_NAME}`);
            try {
                await connection.execute(`ALTER TABLE QuestionPaper DROP FOREIGN KEY ${c.CONSTRAINT_NAME}`);
            } catch (e) {
                console.log(`Skipped dropping ${c.CONSTRAINT_NAME}: ${e.message}`);
            }
        }

        // 4. Update QuestionPaper to use facultyCode as userId
        console.log("Updating QuestionPaper values...");
        await connection.execute(`
            UPDATE QuestionPaper q
            JOIN User u ON q.userId = u.id
            SET q.userId = u.facultyCode
        `);

        // 5. Change Primary Key of User
        console.log("Changing User Primary Key...");
        try {
            await connection.execute("ALTER TABLE User DROP PRIMARY KEY");
        } catch (e) {
            console.log("Note: " + e.message);
        }

        await connection.execute("ALTER TABLE User MODIFY COLUMN facultyCode VARCHAR(255) NOT NULL");
        await connection.execute("ALTER TABLE User ADD PRIMARY KEY (facultyCode)");

        // 6. Restore Foreign Key in QuestionPaper
        console.log("Restoring foreign keys...");
        try {
            await connection.execute(`
                ALTER TABLE QuestionPaper 
                ADD CONSTRAINT fk_user_facultyCode 
                FOREIGN KEY (userId) REFERENCES User(facultyCode)
            `);
        } catch (e) {
            console.log("FK Restore failed: " + e.message);
        }

        // 7. Cleanup
        console.log("Cleaning up columns...");
        if (columnNames.includes('id')) {
            try {
                await connection.execute("ALTER TABLE User DROP COLUMN id");
            } catch (e) {
                console.log("Column 'id' already dropped or protected: " + e.message);
            }
        }
        if (columnNames.includes('stream')) {
            try {
                await connection.execute("ALTER TABLE User DROP COLUMN stream");
            } catch (e) {
                console.log("Column 'stream' already dropped: " + e.message);
            }
        }

        console.log("Migration completed successfully!");
    } catch (error) {
        console.error("Migration failed:", error);
    } finally {
        await connection.end();
    }
}

migrate();
