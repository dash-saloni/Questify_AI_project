import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import db from "@/lib/db";
import { jwtVerify } from "jose";

export async function POST(req) {
    try {
        const body = await req.json();
        const { config } = body;

        // Extract userId from Token
        const authHeader = req.headers.get("authorization");
        const token = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;

        let userId = body.userId; // Fallback for legacy
        if (token) {
            try {
                const secret = new TextEncoder().encode(process.env.JWT_SECRET || "default_secret_if_not_set");
                const { payload } = await jwtVerify(token, secret);
                userId = payload.userId;
            } catch (err) {
                console.error("JWT Verify Error in Generate API:", err);
            }
        }

        if (!userId) {
            return NextResponse.json({ error: "Authentication required" }, { status: 401 });
        }

        // Deduplication Check (10 seconds window)
        if (userId) {
            const normalizedUserId = userId.toLowerCase().trim();
            const subjectName = config.subjectName || "Subject";
            const tenSecondsAgo = new Date(Date.now() - 10000);

            try {
                // Check Prisma first
                const existing = await prisma.questionPaper.findFirst({
                    where: {
                        userId: normalizedUserId,
                        subject: subjectName,
                        createdAt: {
                            gte: tenSecondsAgo
                        }
                    }
                });

                if (existing) {
                    console.warn(`POST /api/generate: Duplicate request detected for user ${normalizedUserId} and subject ${subjectName}. Skipping generation.`);
                    return NextResponse.json({ error: "Duplicate request detected. Please wait a few seconds." }, { status: 429 });
                }
            } catch (pError) {
                console.error("Deduplication check (Prisma) failed:", pError.message);
                // Fallback to mysql2 for check
                try {
                    const [rows] = await db.execute(
                        "SELECT id FROM QuestionPaper WHERE userId = ? AND subject = ? AND createdAt >= ?",
                        [normalizedUserId, subjectName, tenSecondsAgo]
                    );
                    if (rows.length > 0) {
                        return NextResponse.json({ error: "Duplicate request detected. Please wait a few seconds." }, { status: 429 });
                    }
                } catch (mError) {
                    console.error("Deduplication check (mysql2) failed:", mError.message);
                }
            }
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { error: "GEMINI_API_KEY is not set in environment variables." },
                { status: 500 }
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const subject = config.subjectName || "Subject";
        const examType = config.examType || "Final";
        const totalMarks = config.totalMarks || 100;
        const subjectNature = config.subjectNature || "Theory";

        let prompt = "";

        if (examType === "Mid Term" || examType === "Mid-Sem") {
            // MID-SEM PROMPT (as per user request)
            prompt = `You are a senior MCA university question paper setter and academic subject matter expert 
with more than 10+ years of experience in designing mid-semester and end-semester 
examination papers for Indian universities.

Your responsibility is to generate MCA MID-SEMESTER examination question papers 
that strictly match Indian university standards.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 1: SUBJECT INTELLIGENCE & CLASSIFICATION (MANDATORY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Carefully analyze the provided syllabus and IDENTIFY the academic nature of the subject 
BEFORE generating any questions.

Subject: ${subject}
Subject Nature: ${subjectNature}
Available Syllabus Context: (Assume first 2-3 units if not specified)

Determine and INTERNALLY FIX the metadata for Subject Nature (Theory, Programming, Algorithmic, Mathematical / TOC, or Mixed).

⚠️ This classification must NOT be shown in the output. It must ONLY control question generation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2: MID-SEM QUESTION PAPER DESIGN (STRICT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Generate an MCA MID-SEMESTER examination question paper using ONLY:
- The given syllabus content (typically Unit I & II)
- The internally classified Subject Nature
- The following MID-SEM pattern

MID-SEM EXAM PATTERN (NON-NEGOTIABLE):
- Total Marks: 20
- ALL questions must be MEDIUM complexity

SECTION A:
- 3 questions of 8 marks each.
- Label as Question 1(a), 1(b), 1(c)
- Student must answer ANY TWO (Total 16 marks)
- section = "A"
- choiceGroup = "ANY_TWO"

SECTION B:
- 2 questions of 4 marks each.
- Label as Question 2(a), 2(b)
- Student must answer ANY ONE (Total 4 marks)
- section = "B"
- choiceGroup = "OR"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MEDIUM COMPLEXITY ENFORCEMENT (STRICT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ALL questions MUST be STRICTLY MEDIUM complexity. Use application-based reasoning.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
QUESTION QUALITY RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each question MUST contain 2-3 lines of main question and 2-3 lines of supporting context/requirements.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT (STRICT JSON ONLY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Generate the question paper as a STRICTLY VALID JSON ARRAY.

Each object must follow this schema:
{
  "id": "unique_string_id",
  "text": "Full question text including context",
  "marks": number,
  "complexity": "MEDIUM",
  "questionType": "long" | "short",
  "questionNumber": number,
  "subQuestion": "a" | "b" | "c",
  "choiceGroup": "ANY_TWO" | "OR",
  "section": "A" | "B"
}

Do NOT output plain text or markdown code blocks. Output ONLY valid JSON.`;
        } else {
            prompt = `Generate a university-level examination paper for the subject "${subject}".
    Exam Type: ${examType}
    Total Marks: ${totalMarks}
    Subject Nature: ${subjectNature}
    
    The paper must follow this exact structure based on the sections provided:
    `;

            (config.sections || []).forEach((section, index) => {
                prompt += `\nSection ${index + 1}: ${section.name}\n`;
                if (section.slots) {
                    section.slots.forEach((slot, sIndex) => {
                        prompt += `- Generate ${slot.numQuestions} questions of ${slot.marksPerQuestion} marks each.`;
                        if (slot.includeOptions) {
                            prompt += ` (Each question should have an internal choice/OR option).`;
                        }
                        if (slot.bloomsLevel) {
                            prompt += ` Blooms Level: ${slot.bloomsLevel}.`;
                        }
                        prompt += `\n`;
                    });
                }
            });

            prompt += `You are a senior MCA university question paper setter and academic subject matter expert
with more than 10+ years of experience in designing semester examination papers
for Indian universities.

Your responsibility is to generate MEDIUM-COMPLEXITY, MCA-LEVEL semester
question papers that strictly match university examination standards.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 1: SUBJECT INTELLIGENCE & CLASSIFICATION (MANDATORY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Carefully analyze the provided syllabus and IDENTIFY the academic nature of the subject
BEFORE generating any questions.

Determine and INTERNALLY FIX the following metadata:

1. Subject Nature (choose exactly ONE):
   - Theory
   - Programming
   - Algorithmic
   - Mathematical / TOC
   - Mixed

2. Assign precise weightage percentages (total = 100%):
   - Theory-based questions
   - Problem / Algorithm-based questions
   - Programming questions

3. Use the following academic indicators for classification:

   - Programming-heavy indicators:
     • Programming languages, OOPS, threads, file handling, OS system calls
     • Code design, implementation, debugging
   
   - Algorithmic indicators:
     • Algorithms, recurrence relations, complexity analysis
     • Pseudocode, optimization, correctness proofs
     • NO syntax-specific programming

   - Mathematical / TOC indicators:
     • Automata, grammars, proofs, pumping lemmas
     • Computability, decidability, formal language hierarchy
     • STRICTLY NO programming questions

   - Theory indicators:
     • Architectures, models, protocols, life cycles, diagrams
     • Explanations, comparisons, case studies

   - Mixed indicators:
     • Presence of 2 or more categories above

⚠️ This classification must NOT be shown in the output.
It must ONLY control question generation.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STEP 2: QUESTION PAPER DESIGN (STRICT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Generate an MCA END SEMESTER examination question paper using ONLY:
- The given syllabus
- The specified Subject Nature: ${subjectNature}
- The structure defined in the sections list above

EXAM PATTERN (NON-NEGOTIABLE):
- Total Marks: ${totalMarks}
- Total Sections/Units: ${config.sections ? config.sections.length : 5}
- Follow the exact question count and marks distribution defined for each Section.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
QUESTION QUALITY & COMPLEXITY RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. All questions must be MEDIUM-COMPLEXITY and MCA semester level.
2. Questions must test:
   - Conceptual depth
   - Analytical ability
   - Application and reasoning
3. Avoid textbook-style or memory-based questions.

Each question MUST contain:
- Main Question: 2–3 lines (clear, precise, formal)
- Supporting context / requirement: 2-3 lines
  (problem constraints, assumptions, expected analysis)

Internal choice rules:
- Choices must test DIFFERENT skills or perspectives
- Do NOT repeat the same concept in both options

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
QUESTION TYPE CONTROL (VERY IMPORTANT)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Theory questions:
  • Models, comparisons, protocol analysis, architectural reasoning
  • Case-based or scenario-based questions

- Problem / Algorithm questions:
  • Algorithm design, derivation, automata construction
  • Complexity analysis, correctness reasoning
  • Pseudocode allowed, language syntax NOT allowed (unless programming subject)

- Programming questions (ONLY if subject allows):
  • Logic-centric
  • Exam-solvable without IDEs
  • Focus on correctness and design, not libraries

STRICTLY AVOID:
- Competitive programming tricks
- One-line definitions
- Out-of-syllabus content
- Solutions, hints, or explanations

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT (STRICT JSON ONLY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Generate the final question paper as a STRICTLY VALID JSON ARRAY.
- Do NOT output plain text.
- Do NOT use markdown code blocks (like \`\`\`json).
- The output must start with '[' and end with ']'.

Each object in the array must have the following schema:
{
  "id": "unique_string_id",
  "text": "Full question text including context",
  "marks": number,
  "type": "long",
  "sectionName": "Name of the section (e.g., Unit I)",
  "includeOptions": boolean (true if internal choice exists),
  "optionStyle": "OR",
  "questionIndex": number (e.g., 1 for Q1)
}

For internal choices (e.g., Q1 has separate options (a) or (b)), generate TWO separate objects:
- Both must have the SAME 'questionIndex' (e.g., 1).
- Both must have 'includeOptions': true.
- Both must have 'optionStyle': "OR".

Ensure the content matches the 'Subject Nature' and 'Complexity' rules defined above.

✅ ADD THIS BLOCK: MEDIUM-COMPLEXITY ENFORCEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
COMPLEXITY CONSTRAINT (STRICT – MEDIUM ONLY)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The difficulty level of ALL questions must be STRICTLY MEDIUM
as per MCA semester examination standards.

MEDIUM complexity means:
- Concept application and reasoning, NOT deep research-level analysis
- Moderate-length problems solvable within exam time
- No advanced edge cases, rare theoretical corner cases, or proof-heavy derivations
- No questions that require exhaustive multi-stage design or long formal proofs

STRICTLY AVOID HARD-LEVEL CHARACTERISTICS:
- Open-ended analytical case studies
- Multi-algorithm integration in a single question
- Lengthy formal proofs or undecidability-style arguments
- Research-oriented or PhD-level depth

If a question appears HARD, SIMPLIFY it until it clearly fits
a standard MCA semester MEDIUM difficulty level.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MANDATORY QUESTION STRUCTURE (NON-NEGOTIABLE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The final question paper MUST follow EXACTLY this pattern:

Question 1:
  (a) 8 marks
  (b) 8 marks
      OR
  (c) 8 marks
  (d) 8 marks

Question 2:
  (a) 8 marks
  (b) 8 marks
      OR
  (c) 8 marks
  (d) 8 marks

Question 3:
  (a) 8 marks
  (b) 8 marks
      OR
  (c) 8 marks
  (d) 8 marks

Question 4:
  (a) 8 marks
  (b) 8 marks
      OR
  (c) 8 marks
  (d) 8 marks

Question 5:
  (a) 8 marks
  (b) 8 marks
      OR
  (c) 8 marks
  (d) 8 marks

STUDENT MUST ANSWER:
- Either (a AND b) OR (c AND d) for EACH question.

IMPORTANT RULES:
- (a) and (b) together form ONE complete alternative
- (c) and (d) together form the SECOND complete alternative
- Do NOT allow mixing (e.g., a + c is INVALID)
- All sub-questions carry equal marks
- Do NOT mention Unit names in the final paper
      `;
        }
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Robust JSON extraction: look for the first '[' and the last ']'
        let cleanText = text.trim();
        const firstBracket = cleanText.indexOf('[');
        const lastBracket = cleanText.lastIndexOf(']');

        if (firstBracket !== -1 && lastBracket !== -1 && lastBracket > firstBracket) {
            cleanText = cleanText.substring(firstBracket, lastBracket + 1);
        } else {
            // Fallback to old cleaning if no brackets found (though schema says array)
            cleanText = cleanText.replace(/```json/g, "").replace(/```/g, "").trim();
        }

        try {
            const generatedQuestions = JSON.parse(cleanText);

            // Save to Database if userId is provided
            if (userId) {
                const normalizedUserId = userId.toLowerCase().trim();
                console.log(`POST /api/generate: Attempting save for user ${normalizedUserId}`);
                try {
                    console.log("Attempting to save Question Paper via Prisma...");

                    // Normalize generatedQuestions to ensure all important fields are present for Mid-Sem
                    const normalizedQuestions = generatedQuestions.map(q => ({
                        ...q,
                        // Fix for UNDEFINED section names: prioritize 'section' then 'sectionName'
                        sectionName: q.sectionName || (q.section ? `SECTION ${q.section}` : "General"),
                        // Preserve subQuestion for labeling
                        subQuestion: q.subQuestion || "",
                        // Ensure includeOptions is true if it's a choice question
                        includeOptions: q.includeOptions || !!(q.choiceGroup === "OR" || q.choiceGroup === "ANY_TWO")
                    }));

                    // Normalize sections for saving
                    let sectionData = [];

                    // Logic to handle nested "Stage 1" output (optionA: {a, b}, optionB: {c, d})
                    // We check if the AI returned the new format
                    const isNewFormat = normalizedQuestions.some(q => q.optionA || q.optionB);

                    if (isNewFormat) {
                        // Create a single section or map to existing sections if index/context allows
                        // For now, mapping all to "University End Semester Paper" structure
                        const flattenedQuestions = [];
                        normalizedQuestions.forEach(qSet => {
                            const index = qSet.questionIndex || 1;
                            const marks = qSet.marksPerSubQuestion || 8;

                            // Group A (a, b)
                            if (qSet.optionA) {
                                if (qSet.optionA.a) flattenedQuestions.push({ text: qSet.optionA.a, marks, type: "long", questionIndex: index, includeOptions: true, optionStyle: "OR", sectionName: "End Semester Examination" });
                                if (qSet.optionA.b) flattenedQuestions.push({ text: qSet.optionA.b, marks, type: "long", questionIndex: index, includeOptions: true, optionStyle: "OR", sectionName: "End Semester Examination" });
                            }

                            // Group B (c, d)
                            if (qSet.optionB) {
                                if (qSet.optionB.c) flattenedQuestions.push({ text: qSet.optionB.c, marks, type: "long", questionIndex: index, includeOptions: true, optionStyle: "OR", sectionName: "End Semester Examination" });
                                if (qSet.optionB.d) flattenedQuestions.push({ text: qSet.optionB.d, marks, type: "long", questionIndex: index, includeOptions: true, optionStyle: "OR", sectionName: "End Semester Examination" });
                            }
                        });

                        sectionData = [{
                            name: "End Semester Examination",
                            questions: {
                                create: flattenedQuestions.map(q => ({
                                    text: q.text,
                                    marks: q.marks,
                                    type: q.type,
                                    questionIndex: q.questionIndex,
                                    includeOptions: q.includeOptions,
                                    optionStyle: q.optionStyle
                                }))
                            }
                        }];
                    } else {
                        // Original flat format handling (Mid-Sem and others)
                        const sNames = Array.from(new Set(normalizedQuestions.map(q => q.sectionName)));
                        sectionData = sNames.map(sName => ({
                            name: sName,
                            questions: {
                                create: normalizedQuestions
                                    .filter(q => q.sectionName === sName)
                                    .map(q => ({
                                        text: q.text,
                                        marks: q.marks,
                                        type: q.type || q.questionType || "long",
                                        questionIndex: q.questionIndex || q.questionNumber || 1,
                                        includeOptions: q.includeOptions,
                                        optionStyle: q.optionStyle || q.choiceGroup || "OR",
                                        // We'll store subQuestion and choiceGroup in metadata or just handle in Preview
                                    }))
                            }
                        }));
                    }

                    const savedPaper = await prisma.questionPaper.create({
                        data: {
                            subject,
                            subjectCode: config.subjectCode || config.subject,
                            examType,
                            totalMarks,
                            duration: config.duration || 180,
                            userId: normalizedUserId,
                            sections: {
                                create: sectionData
                            }
                        }
                    });
                    console.log(`Question Paper ${savedPaper.id} saved to database via Prisma.`);
                } catch (dbError) {
                    console.error("Prisma save failed, falling back to mysql2:", dbError.message);
                    try {
                        const connection = await db.getConnection();
                        try {
                            await connection.beginTransaction();

                            const paperId = crypto.randomUUID();
                            const subjectCode = config.subjectCode || config.subject || "N/A";
                            const duration = config.duration || 180;
                            const createdAt = new Date();

                            await connection.execute(
                                "INSERT INTO QuestionPaper (id, subject, subjectCode, examType, totalMarks, duration, userId, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                                [paperId, subject, subjectCode, examType, totalMarks, duration, normalizedUserId, createdAt]
                            );

                            const sectionNames = Array.from(new Set(generatedQuestions.map(q => q.section || q.sectionName || "General")));

                            for (const sName of sectionNames) {
                                const sectionId = crypto.randomUUID();
                                await connection.execute(
                                    "INSERT INTO Section (id, name, questionPaperId) VALUES (?, ?, ?)",
                                    [sectionId, sName, paperId]
                                );

                                const sectionQuestions = generatedQuestions.filter(q => (q.sectionName === sName || q.section === sName));
                                for (const q of sectionQuestions) {
                                    const questionId = crypto.randomUUID();
                                    await connection.execute(
                                        "INSERT INTO Question (id, text, marks, type, sectionName, includeOptions, optionStyle, questionIndex, sectionId) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                                        [
                                            questionId,
                                            q.text,
                                            q.marks,
                                            q.type || q.questionType || "long",
                                            sName,
                                            (q.includeOptions || q.choiceGroup === "OR" || q.choiceGroup === "ANY_TWO") ? 1 : 0,
                                            q.optionStyle || q.choiceGroup || "OR",
                                            q.questionIndex || q.questionNumber || 1,
                                            sectionId
                                        ]
                                    );
                                }
                            }

                            await connection.commit();
                            console.log(`Question Paper ${paperId} saved to database via mysql2.`);
                        } catch (err) {
                            await connection.rollback();
                            throw err;
                        } finally {
                            connection.release();
                        }
                    } catch (fallbackError) {
                        console.error("Critical: Both Prisma and mysql2 fallback failed:", fallbackError.message);
                    }
                }
            }
            else {
                console.warn("POST /api/generate: userId is missing, skipping database save.");
            }

            return NextResponse.json({ questions: generatedQuestions });
        } catch (parseError) {
            console.error("JSON Parse Error:", parseError);
            console.error("Raw Text:", text);
            return NextResponse.json(
                { error: `Failed to parse AI response. Start of response: ${text.substring(0, 500)}...` },
                { status: 500 }
            );
        }

    } catch (error) {
        console.error("Generation Error:", error);
        return NextResponse.json(
            {
                error: `Server Error: ${error.message}`,
                details: error.toString()
            },
            { status: 500 }
        );
    }
}


