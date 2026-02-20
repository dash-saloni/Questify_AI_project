import os
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH

def create_documentation():
    doc = Document()
    
    # Helper for detailed tables
    def add_schema_table(doc, title, data):
        doc.add_heading(title, level=2)
        table = doc.add_table(rows=1, cols=3)
        table.style = 'Table Grid'
        hdr_cells = table.rows[0].cells
        hdr_cells[0].text = 'Field Name'
        hdr_cells[1].text = 'Data Type'
        hdr_cells[2].text = 'Detailed Description'
        
        for field, ftype, desc in data:
            row_cells = table.add_row().cells
            row_cells[0].text = field
            row_cells[1].text = ftype
            row_cells[2].text = desc

    # Title
    title = doc.add_heading('KAGAZ AI: Integrated Project Documentation', 0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER

    # New Section: Project Overview (10-15 Lines)
    doc.add_heading('Project Overview', level=1)
    overview_text = (
        "KAGAZ AI is a state-of-the-art, AI-powered question paper generator designed to automate academic assessment "
        "workflows with precision and speed. The platform features strict Role-Based Access Control (RBAC), providing "
        "specialized environments for Admins to manage institutional governance and Faculty members to execute the "
        "'Synthesis Protocol.' Educators can instantly generate high-quality, balanced question papers by uploading or "
        "copy-pasting syllabus content, which the system dynamically vectorizes for intelligent processing. Leveraging "
        " the cutting-edge Google Gemini-2.0-Flash AI model, the engine synthesizes contextually accurate questions "
        "aligned with Bloom's Taxonomy levels. The technical architecture is built on a modern stack including Next.js 14, "
        "React, and Tailwind CSS to deliver a premium 'Neural Aura' UI experience. Data persistence is managed via "
        "Prisma ORM and a MySQL database, ensuring every generated paper is safely housed in a 'Secure Vault.' "
        "Integrated layout engines facilitate the automated export of professional, branded, and ready-to-print A4 PDFs "
        "featuring institutional headers. By bridging the gap between curriculum ingestion and professional evaluation, "
        "KAGAZ AI delivers a zero-latency, reliable ecosystem for educational excellence."
    )
    doc.add_paragraph(overview_text)

    doc.add_page_break()

    # 1. Detailed Project Features
    doc.add_heading('Detailed Project Features', level=1)
    features = [
        ("AI-Powered Question Synthesis", "Utilizes Google Gemini-2.0-Flash to generate unique, context-aware questions from any provided syllabus."),
        ("Hierarchical Syllabus Ingestion", "Automatically parses Units, Modules, and Chapters from raw text to create structured Syllabus Vectors."),
        ("Bloom’s Taxonomy Integration", "Allows pedagogical balancing of exams across cognitive levels (Remember, Apply, Analyze, etc.)."),
        ("Zero-Latency Orchestration", "Next.js serverless architecture ensures paper generation and PDF rendering in under 2 seconds."),
        ("The Secure Institutional Vault", "Reliably stores historical paper metadata and generated content in a relational MySQL database."),
        ("Neural Aura Design Philosophy", "Premium UI featuring glassmorphism and dynamic micro-animations for high-end academic productivity.")
    ]
    for feat, desc in features:
        p = doc.add_paragraph(style='List Bullet')
        run = p.add_run(f"{feat}: ")
        run.bold = True
        p.add_run(desc)

    doc.add_page_break()

    # 2. Detailed Data Structures (One Page Focus)
    doc.add_heading('Data Structures & Database Schema', level=1)
    doc.add_paragraph("This section provides a detailed technical breakdown of the relational entities that power the KAGAZ AI ecosystem.")
    
    user_data = [
        ("facultyCode", "String (PK)", "The primary key identifier for faculty users, assigned during institutional onboarding."),
        ("email", "String (Unique)", "The primary authentication identifier. Must be a unique and valid email address."),
        ("password", "String", "Salted and hashed password string for secure identity management."),
        ("role", "String", "Determines authorization levels: 'faculty' for creators and 'admin' for system governors."),
        ("status", "String", "Tracks account lifecycle: 'active', 'pending', or 'suspended'."),
        ("verified", "Boolean", "Safety flag indicating if the institutional identity has been formally confirmed.")
    ]
    add_schema_table(doc, '1. User Entity (Access & Identity)', user_data)

    paper_data = [
        ("id", "String (CUID)", "A collision-resistant unique identifier that acts as the primary key for the paper record."),
        ("subject", "String", "The official name of the academic course for which the paper is generated."),
        ("examType", "String", "The classification of the assessment (e.g., Internal, Mid-Sem, Final Exam)."),
        ("duration", "Int", "The time limit in minutes allocated for students to complete the examination."),
        ("totalMarks", "Int", "The maximum possible marks assigned to the paper, used for validation logic."),
        ("userId", "String (FK)", "The foreign key relationship linking the paper to its original faculty creator.")
    ]
    add_schema_table(doc, '2. QuestionPaper Entity (The Secure Vault)', paper_data)

    question_data = [
        ("id", "String (PK)", "Unique identifier for each individual question generated via the Synthesis Protocol."),
        ("text", "Text (DB.Text)", "The actual creative content of the question, supporting long strings and characters."),
        ("marks", "Int", "The weightage assigned to the specific question, contributing to the total mark sum."),
        ("type", "String", "Defines the pattern: 'MCQ', 'Short-Answer', 'Descriptive', or 'Numerical'."),
        ("sectionId", "String (FK)", "Foreign key linking the question to its structural container (Section).")
    ]
    add_schema_table(doc, '3. Question Entity (The Synthesis Output)', question_data)

    doc.add_page_break()

    # 3. ER Diagram Details
    doc.add_heading('ER Diagram & Relationships', level=1)
    rels = [
        "User 1:N QuestionPaper: Each faculty member can own and manage a library of academic papers.",
        "QuestionPaper 1:N Section: A paper is structured into logical containers (e.g., Part A, Part B).",
        "Section 1:N Question: Sections serve as the terminal containers for the AI-generated content atoms.",
        "Cascading Deletes: The schema enforces relational integrity; deleting a paper automatically cleans up all associated sections and questions."
    ]
    for rel in rels:
        doc.add_paragraph(rel, style='List Bullet')

    doc.add_page_break()

    # 4. Diagram Prompts
    doc.add_heading('Diagram Synthesis Prompts', level=1)
    prompts = {
        "DFD (Level 0/1)": "Generate a Mermaid.js code for Level 0/1 DFD of KAGAZ AI: show Faculty/Admin inputs, API processing, and PDF/DB outputs.",
        "ER Diagram": "Generate a Mermaid.js ERD script for a schema with User, Paper, Section, and Question using Prisma field notations.",
        "Use Case": "Create a Use Case diagram for Faculty (creating/downloading) and Admin (managing/auditing) actors.",
        "Architectural": "Prompt for a 4-tier diagram: Client (Next.js), Logic (Edge Functions), Intelligence (Gemini), and Persistence (MySQL)."
    }
    for title, prompt in prompts.items():
        doc.add_heading(title, level=2)
        doc.add_paragraph(prompt, style='Intense Quote')

    # Save
    file_path = os.path.join(os.getcwd(), 'KAGAZ_AI_Project_Report.docx')
    doc.save(file_path)
    return file_path

if __name__ == "__main__":
    path = create_documentation()
    print(f"Documentation updated with overview at: {path}")
