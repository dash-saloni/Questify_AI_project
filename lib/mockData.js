// Mock Data for Questify AI - Question Paper Generator
// Simulates API responses for authentication, courses, question banks, etc.

export const mockUsers = {
  admin: {
    id: "admin_001",
    name: "Dr. Admin User",
    email: "a7077375465@gmail.com",
    role: "admin",
    institution: "Engineering Institute",
    createdAt: "2026-01-15",
  },
  faculty: {
    id: "faculty_001",
    name: "Dr. Priya Sharma",
    email: "priya.sharma@questify.edu",
    role: "faculty",
    department: "Computer Science",
    institution: "Engineering Institute",
    specialization: "Data Structures & Algorithms",
    createdAt: "2025-02-20",
  },
  faculty2: {
    id: "faculty_002",
    name: "Prof. Rajesh Kumar",
    email: "rajesh.kumar@questify.edu",
    role: "faculty",
    department: "Electronics",
    institution: "Engineering Institute",
    specialization: "Digital Electronics",
    createdAt: "2025-03-10",
  },
};

export const mockCourses = [
  // 1st Semester
  { id: "cs101", code: "CS-101", name: "C & Data Structures", semester: 1, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs102", code: "CS-102", name: "COA", semester: 1, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs103", code: "CS-103", name: "OS", semester: 1, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs104", code: "CS-104", name: "Software Engineering", semester: 1, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs105", code: "CS-105", name: "Mathematical Foundation of CS", semester: 1, faculty: "faculty_001", department: "Computer Science" },

  // 2nd Semester
  { id: "cs201", code: "CS-201", name: "DBMS", semester: 2, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs202", code: "CS-202", name: "TOC", semester: 2, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs203", code: "CS-203", name: "DAA", semester: 2, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs204", code: "CS-204", name: "DCCN", semester: 2, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs205", code: "CS-205", name: "Core Java", semester: 2, faculty: "faculty_001", department: "Computer Science" },

  // 3rd Semester
  { id: "cs301", code: "CS-301", name: "Compiler Design", semester: 3, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs302", code: "CS-302", name: "DM&DW", semester: 3, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs303", code: "CS-303", name: "Advanced Java", semester: 3, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs304", code: "CS-304", name: "MIS", semester: 3, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs305", code: "CS-305", name: "IoT", semester: 3, faculty: "faculty_001", department: "Computer Science" },

  // 4th Semester
  { id: "cs401", code: "CS-401", name: "Cloud Computing", semester: 4, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs402", code: "CS-402", name: "Cryptography", semester: 4, faculty: "faculty_001", department: "Computer Science" },
  { id: "cs403", code: "CS-403", name: "Machine Learning", semester: 4, faculty: "faculty_001", department: "Computer Science" },
];

export const bloomsTaxonomy = [
  { id: "bloom_1", level: "Remember", color: "bg-blue-100 text-blue-800" },
  { id: "bloom_2", level: "Understand", color: "bg-cyan-100 text-cyan-800" },
  { id: "bloom_3", level: "Apply", color: "bg-green-100 text-green-800" },
  { id: "bloom_4", level: "Analyze", color: "bg-yellow-100 text-yellow-800" },
  { id: "bloom_5", level: "Evaluate", color: "bg-orange-100 text-orange-800" },
  { id: "bloom_6", level: "Create", color: "bg-red-100 text-red-800" },
];

export const courseOutcomes = [
  {
    id: "co_001",
    code: "CO1",
    statement: "Understand fundamental data structures and their applications",
    blooms: ["bloom_1", "bloom_2"],
    course: "course_001",
  },
  {
    id: "co_002",
    code: "CO2",
    statement: "Implement efficient algorithms for problem solving",
    blooms: ["bloom_3", "bloom_4"],
    course: "course_001",
  },
  {
    id: "co_003",
    code: "CO3",
    statement: "Analyze and optimize algorithm performance",
    blooms: ["bloom_4", "bloom_5"],
    course: "course_001",
  },
  {
    id: "co_004",
    code: "CO4",
    statement: "Design novel solutions using data structures",
    blooms: ["bloom_5", "bloom_6"],
    course: "course_001",
  },
];

export const mockQuestionBanks = [
  {
    id: "qb_001",
    name: "DS Basics - Arrays & Linked Lists",
    course: "course_001",
    faculty: "faculty_001",
    questionCount: 24,
    createdAt: "2025-09-01",
    topics: ["Arrays", "Linked Lists", "Memory Management"],
  },
  {
    id: "qb_002",
    name: "DS Advanced - Trees & Graphs",
    course: "course_001",
    faculty: "faculty_001",
    questionCount: 18,
    createdAt: "2025-09-15",
    topics: ["Binary Trees", "AVL Trees", "Graph Algorithms"],
  },
  {
    id: "qb_003",
    name: "DBMS - SQL & Normalization",
    course: "cs201",
    faculty: "faculty_001",
    questionCount: 20,
    createdAt: "2025-10-01",
    topics: ["SQL Queries", "Normalization", "Transaction Management"],
  },
  {
    id: "qb_toc",
    name: "TOC - Finite Automata & Grammars",
    course: "cs202",
    faculty: "faculty_001",
    questionCount: 30,
    createdAt: "2025-11-05",
    topics: ["DFA", "NFA", "Context Free Grammars", "Turing Machines"],
  },
];

export const mockQuestions = {
  qb_001: [
    {
      id: "q_001",
      text: "What is the time complexity of searching an element in an unsorted array?",
      type: "mcq",
      marks: 2,
      options: [
        "O(1)",
        "O(n)",
        "O(log n)",
        "O(n log n)",
      ],
      correctAnswer: 1,
      bloomsLevel: "bloom_1",
      courseOutcome: "co_001",
    },
    {
      id: "q_002",
      text: "Explain the advantages of using a linked list over an array. Provide two examples.",
      type: "short",
      marks: 5,
      bloomsLevel: "bloom_2",
      courseOutcome: "co_001",
    },
    {
      id: "q_003",
      text: "Design an algorithm to reverse a singly linked list. Write pseudocode.",
      type: "long",
      marks: 10,
      bloomsLevel: "bloom_3",
      courseOutcome: "co_002",
    },
  ],
  qb_002: [
    {
      id: "q_004",
      text: "Define AVL tree and explain the rotation operation.",
      type: "short",
      marks: 5,
      bloomsLevel: "bloom_2",
      courseOutcome: "co_001",
    },
    {
      id: "q_005",
      text: "What is the worst-case time complexity of AVL tree operations?",
      type: "mcq",
      marks: 2,
      options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
      correctAnswer: 1,
      bloomsLevel: "bloom_1",
      courseOutcome: "co_001",
    },
  ],
  qb_toc: [
    { id: "toc_1", text: "Design a DFA that accepts strings starting with 'ab' over {a, b}.", type: "long", marks: 8, bloomsLevel: "bloom_3" },
    { id: "toc_2", text: "Explain the difference between DFA and NFA with examples.", type: "long", marks: 8, bloomsLevel: "bloom_2" },
    { id: "toc_3", text: "Convert the given NFA to its equivalent DFA using subset construction.", type: "long", marks: 8, bloomsLevel: "bloom_3" },
    { id: "toc_4", text: "State and prove Pumping Lemma for Regular Languages.", type: "long", marks: 8, bloomsLevel: "bloom_5" },
    { id: "toc_5", text: "Define Context Free Grammar (CFG) and provide an example for {a^n b^n | n >= 1}.", type: "long", marks: 8, bloomsLevel: "bloom_2" },
    { id: "toc_6", text: "What is an Ambiguous Grammar? Show that the given grammar is ambiguous.", type: "long", marks: 8, bloomsLevel: "bloom_4" },
    { id: "toc_7", text: "Design a Pushdown Automata (PDA) for the language L = {ww^R | w ∈ {a, b}*}.", type: "long", marks: 8, bloomsLevel: "bloom_6" },
    { id: "toc_8", text: "Explain the Church-Turing Thesis and its significance in computation.", type: "long", marks: 8, bloomsLevel: "bloom_2" },
    { id: "toc_9", text: "Design a Turing Machine that performs addition of two unary numbers.", type: "long", marks: 8, bloomsLevel: "bloom_6" },
    { id: "toc_10", text: "Explain the Hierarchy of Languages according to Noam Chomsky.", type: "long", marks: 8, bloomsLevel: "bloom_2" },
    { id: "toc_11", text: "What are Decidable and Undecidable problems? Give examples.", type: "long", marks: 8, bloomsLevel: "bloom_1" },
  ],
};

export const mockPreviousPapers = [
  {
    id: "paper_2023_sem1",
    courseCode: "CS301",
    examType: "Mid Term",
    year: 2023,
    semester: 1,
    totalMarks: 30,
    duration: 60,
    questions: [
      "What is the time complexity of searching an element in an unsorted array?",
      "Explain the advantages of using a linked list over an array.",
      "Design an algorithm to reverse a singly linked list.",
    ],
  },
  {
    id: "paper_2023_final",
    courseCode: "CS301",
    examType: "Final",
    year: 2023,
    semester: 2,
    totalMarks: 100,
    duration: 180,
    questions: [
      "What is the time complexity of binary search?",
      "Explain AVL tree rotations with examples.",
      "Design a hash table with collision handling.",
    ],
  },
];

export const mockSystemStats = {
  totalUsers: 2500,
  totalFaculty: 125,
  totalStudents: 2375,
  totalCourses: 48,
  totalPapers: 1240,
  totalQuestions: 8540,
};

export const mockFacultyList = [
  {
    id: "faculty_001",
    name: "Dr. Priya Sharma",
    email: "priya.sharma@questify.edu",
    department: "Computer Science",
    papers: 24,
    questions: 156,
    status: "active",
    joinDate: "2025-02-20",
  },
  {
    id: "faculty_002",
    name: "Prof. Rajesh Kumar",
    email: "rajesh.kumar@questify.edu",
    department: "Electronics",
    papers: 12,
    questions: 87,
    status: "active",
    joinDate: "2025-03-10",
  },
  {
    id: "faculty_003",
    name: "Dr. Anjali Patel",
    email: "anjali.patel@questify.edu",
    department: "Mechanical",
    papers: 8,
    questions: 42,
    status: "inactive",
    joinDate: "2026-01-05",
  },
];

// Mock API simulation function
export const getAuthUser = (email) => {
  if (email === "a7077375465@gmail.com") return mockUsers.admin;
  if (email === "admin@questify.edu") return mockUsers.admin; // Keep legacy for compatibility if needed
  if (email === "priya.sharma@questify.edu") return mockUsers.faculty;
  if (email === "rajesh.kumar@questify.edu") return mockUsers.faculty2;
  return null;
};

export const getCourseOutcomesForCourse = (courseId) => {
  return courseOutcomes.filter((co) => co.course === courseId);
};

export const getBloomsLevel = (bloomId) => {
  return bloomsTaxonomy.find((b) => b.id === bloomId);
};

export const calculateSimilarityScore = (currentQuestions, previousPaperQuestions) => {
  // Simple mock similarity calculation
  const commonQuestions = currentQuestions.filter((q) =>
    previousPaperQuestions.includes(q)
  ).length;

  const totalQuestions = Math.max(
    currentQuestions.length,
    previousPaperQuestions.length
  );
  const similarityPercentage = (commonQuestions / totalQuestions) * 100;

  return Math.round(similarityPercentage);
};

export const getQuestionBanksForFaculty = (facultyId) => {
  return mockQuestionBanks.filter((qb) => qb.faculty === facultyId);
};

export const getPreviousPapersForCourse = (courseCode) => {
  return mockPreviousPapers.filter((pp) => pp.courseCode === courseCode);
};

export const getCoursesForFaculty = (facultyId) => {
  return mockCourses.filter((c) => c.faculty === facultyId);
};

export const getCourseById = (courseId) => {
  return mockCourses.find((c) => c.id === courseId);
};

export const getQuestionBankById = (qbId) => {
  return mockQuestionBanks.find((qb) => qb.id === qbId);
};

export const getQuestionsFromBank = (bankId) => {
  return mockQuestions[bankId] || [];
};

export const searchQuestionBanks = (query, facultyId) => {
  return mockQuestionBanks.filter(
    (qb) =>
      qb.faculty === facultyId &&
      (qb.name.toLowerCase().includes(query.toLowerCase()) ||
        qb.course.toLowerCase().includes(query.toLowerCase()))
  );
};
