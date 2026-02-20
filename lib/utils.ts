import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Mock data utility functions

/**
 * Validates paper configuration before generation
 */
export function validatePaperConfig(config: any): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!config.subject) {
    errors.push('Course/Subject is required')
  }

  if (!config.examType) {
    errors.push('Exam type is required')
  }

  if (!config.duration || config.duration < 30 || config.duration > 300) {
    errors.push('Duration must be between 30 and 300 minutes')
  }

  if (!config.sections || config.sections.length === 0) {
    errors.push('At least one section is required')
  }

  if (config.sections && config.sections.length > 0) {
    config.sections.forEach((section: any, idx: number) => {
      if (!section.name) {
        errors.push(`Section ${idx + 1}: Name is required`)
      }
      if (!section.slots || section.slots.length === 0) {
        errors.push(`Section ${idx + 1}: At least one question slot is required`)
      }
    })
  }

  if (config.contentSource === 'questionBank' && !config.selectedQuestionBank) {
    errors.push('Please select a question bank')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * Calculates total marks from paper configuration
 */
export function calculateTotalMarks(sections: any[]): number {
  return sections.reduce((total, section) => {
    const sectionMarks = (section.slots || []).reduce(
      (sum: number, slot: any) => sum + slot.numQuestions * slot.marksPerQuestion,
      0
    )
    return total + sectionMarks
  }, 0)
}

/**
 * Calculates total questions from paper configuration
 */
export function calculateTotalQuestions(sections: any[]): number {
  return sections.reduce((total, section) => {
    const sectionQuestions = (section.slots || []).reduce(
      (sum: number, slot: any) => sum + slot.numQuestions,
      0
    )
    return total + sectionQuestions
  }, 0)
}

/**
 * Gets similarity color class based on score
 */
export function getSimilarityColorClass(score: number): {
  text: string
  bg: string
  border: string
} {
  if (score < 20) {
    return {
      text: 'text-green-400',
      bg: 'bg-green-900/20',
      border: 'border-green-800',
    }
  }
  if (score < 40) {
    return {
      text: 'text-yellow-400',
      bg: 'bg-yellow-900/20',
      border: 'border-yellow-800',
    }
  }
  return {
    text: 'text-red-400',
    bg: 'bg-red-900/20',
    border: 'border-red-800',
  }
}

/**
 * Formats date to readable string
 */
export function formatDate(date: string | Date): string {
  const d = new Date(date)
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * Generates unique ID for sections/slots
 */
export function generateId(): number {
  return Date.now()
}

/**
 * Downloads content as JSON file
 */
export function downloadAsJSON(data: any, filename: string): void {
  const element = document.createElement('a')
  element.setAttribute(
    'href',
    `data:text/plain;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`
  )
  element.setAttribute('download', `${filename}.json`)
  element.style.display = 'none'
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
}

/**
 * Checks if user is authenticated
 */
export function isUserAuthenticated(): boolean {
  if (typeof window === 'undefined') return false
  return !!localStorage.getItem('kaagaz_user')
}

/**
 * Gets current logged-in user
 */
export function getCurrentUser(): any {
  if (typeof window === 'undefined') return null
  const user = localStorage.getItem('kaagaz_user')
  return user ? JSON.parse(user) : null
}

/**
 * Logs out current user
 */
export function logoutUser(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('kaagaz_user')
  }
}
