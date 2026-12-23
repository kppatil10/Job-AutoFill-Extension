export const RESUME_PATTERNS = {

    email:
        /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,

    phone:
        /(?<![\w.+-])(?:\+?\d{1,3}[ -]?)?(?:\(\d{2,4}\)[ -]?)?\d(?:[ .-]?\d){9,13}(?![\w-])/g,

    linkedin:
        /(?:https?:\/\/)?(?:[a-z]{2,3}\.|www\.)?linkedin\.com\/in\/[a-z0-9_%.-]+\/?/i,

    github:
        /(?:https?:\/\/)?(?:www\.)?github\.com\/[a-z0-9-]+(?:\/[a-z0-9_.-]+)*\/?/gi,

    leetcode:
        /(?:https?:\/\/)?(?:www\.)?leetcode\.com\/(?:u\/)?[a-z0-9_-]+\/?/i,

    url:
        /https?:\/\/[^\s<>"']+|www\.[^\s<>"']+/gi,

    cgpa:
        /\b(?:CGPA|GPA|SGPA)\s*[:=-]?\s*(\d{1,2}(?:\.\d{1,2})?)(?:\s*\/\s*(\d{1,2}(?:\.\d+)?))?/i,

    percentage:
        /\b(\d{1,3}(?:\.\d{1,2})?)\s*%/,

    graduationYear:
        /\b(?:graduation(?:\s+year)?|year\s+of\s+passing|passing\s+year|expected\s+graduation)\s*[:=-]?\s*((?:19|20)\d{2})\b/i
};