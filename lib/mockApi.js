// Mock API Layer - Simulates backend API calls using mock data
// This file provides clean, organized access to mock data for all components

import {
  mockUsers,
  mockCourses,
  mockQuestionBanks,
  mockQuestions,
  bloomsTaxonomy,
  courseOutcomes,
  mockPreviousPapers,
  mockSystemStats,
  mockFacultyList,
  getAuthUser,
  getCourseOutcomesForCourse,
  getBloomsLevel,
  calculateSimilarityScore,
  getQuestionBanksForFaculty,
  getPreviousPapersForCourse,
  getCoursesForFaculty,
  getCourseById,
  getQuestionBankById,
  getQuestionsFromBank,
  searchQuestionBanks,
} from "./mockData";

// ============================================
// AUTHENTICATION API
// ============================================
export const authApi = {
  async login(email, password) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = getAuthUser(email);
        const isAdmin = user && user.role === "admin";
        const isValidPassword = (isAdmin && password === "Alexa@123") || (!isAdmin && password === "demo");

        if (user && isValidPassword) {
          resolve({ success: true, user });
        } else {
          resolve({
            success: false,
            error: "Invalid credentials",
          });
        }
      }, 500);
    });
  },

  async getAuthUser(email) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = getAuthUser(email);
        resolve(user || null);
      }, 300);
    });
  },
};

// ============================================
// COURSES API
// ============================================
export const coursesApi = {
  async getAll() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockCourses);
      }, 300);
    });
  },

  async getById(courseId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getCourseById(courseId));
      }, 300);
    });
  },

  async getForFaculty(facultyId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getCoursesForFaculty(facultyId));
      }, 300);
    });
  },

  async getOutcomes(courseId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getCourseOutcomesForCourse(courseId));
      }, 300);
    });
  },
};

// ============================================
// QUESTION BANKS API
// ============================================
export const questionBanksApi = {
  async getAll() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockQuestionBanks);
      }, 300);
    });
  },

  async getForFaculty(facultyId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getQuestionBanksForFaculty(facultyId));
      }, 300);
    });
  },

  async getById(bankId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getQuestionBankById(bankId));
      }, 300);
    });
  },

  async search(query, facultyId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(searchQuestionBanks(query, facultyId));
      }, 300);
    });
  },

  async getQuestions(bankId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getQuestionsFromBank(bankId));
      }, 300);
    });
  },

  async create(bankData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newBank = {
          ...bankData,
          id: `qb_${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        resolve({ success: true, bank: newBank });
      }, 500);
    });
  },

  async delete(bankId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: "Bank deleted successfully" });
      }, 500);
    });
  },
};

// ============================================
// QUESTION PAPERS API
// ============================================
export const papersApi = {
  async getPreviousPapers(courseCode) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getPreviousPapersForCourse(courseCode));
      }, 300);
    });
  },

  async calculateUniqueness(currentQuestions, courseCode) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const previousPapers = getPreviousPapersForCourse(courseCode);
        if (previousPapers.length === 0) {
          resolve({
            similarityScore: 0,
            isUnique: true,
            warning: false,
          });
          return;
        }

        const lastPaper = previousPapers[previousPapers.length - 1];
        const similarityScore = calculateSimilarityScore(
          currentQuestions.map((q) => q.text || q),
          lastPaper.questions || []
        );

        resolve({
          similarityScore,
          isUnique: similarityScore < 20,
          warning: similarityScore > 20,
          lastPaperYear: lastPaper.year,
        });
      }, 500);
    });
  },

  async generatePaper(paperConfig) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate paper generation
        const paper = {
          id: `paper_${Date.now()}`,
          ...paperConfig,
          createdAt: new Date().toISOString(),
          status: "generated",
        };
        resolve({ success: true, paper });
      }, 1000);
    });
  },
};

// ============================================
// BLOOM'S TAXONOMY API
// ============================================
export const bloomsApi = {
  async getAll() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(bloomsTaxonomy);
      }, 300);
    });
  },

  async getById(bloomId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getBloomsLevel(bloomId));
      }, 300);
    });
  },
};

// ============================================
// COURSE OUTCOMES API
// ============================================
export const courseOutcomesApi = {
  async getAll() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(courseOutcomes);
      }, 300);
    });
  },

  async getForCourse(courseId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getCourseOutcomesForCourse(courseId));
      }, 300);
    });
  },
};

// ============================================
// ADMIN API
// ============================================
export const adminApi = {
  async getSystemStats() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockSystemStats);
      }, 500);
    });
  },

  async getFacultyList() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockFacultyList);
      }, 500);
    });
  },

  async searchFaculty(query) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const results = mockFacultyList.filter(
          (f) =>
            f.name.toLowerCase().includes(query.toLowerCase()) ||
            f.email.toLowerCase().includes(query.toLowerCase()) ||
            f.department.toLowerCase().includes(query.toLowerCase())
        );
        resolve(results);
      }, 300);
    });
  },

  async updateFaculty(facultyId, updates) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: "Faculty updated" });
      }, 500);
    });
  },

  async deleteFaculty(facultyId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: "Faculty deleted" });
      }, 500);
    });
  },
};
