import { z } from "zod";


const text = z.string();

const textArray = z.array(z.string());


// Personal Information

const personalInformationSchema = z.object({

    fullName: text,
    firstName: text,
    middleName: text,
    lastName: text,

    email: text,
    phone: text,

    address: text,
    city: text,
    state: text,
    country: text,
    postalCode: text

});


// Social Links

const socialLinksSchema = z.object({

    linkedin: text,
    github: text,
    leetcode: text,
    portfolio: text,
    hackerrank: text,

    otherLinks: textArray

});


// Education

const educationSchema = z.object({

    institution: text,
    degree: text,
    branch: text,

    location: text,

    startDate: text,
    endDate: text,
    graduationYear: text,

    cgpa: text,
    cgpaScale: text,
    percentage: text

});


// Technical Skills

const skillsSchema = z.object({

    programmingLanguages: textArray,
    frontend: textArray,
    backend: textArray,
    databases: textArray,
    devOps: textArray,
    cloud: textArray,
    testing: textArray,
    tools: textArray,
    coreConcepts: textArray,
    softSkills: textArray,
    otherSkills: textArray

});


// Projects

const projectSchema = z.object({

    name: text,
    description: text,

    technologies: textArray,
    highlights: textArray,

    githubUrl: text,
    liveUrl: text,
    otherLinks: textArray,

    startDate: text,
    endDate: text

});


// Work Experience and Internships

const experienceSchema = z.object({

    company: text,
    role: text,
    employmentType: text,
    location: text,

    startDate: text,
    endDate: text,

    description: text,
    responsibilities: textArray,
    technologies: textArray

});


// Certifications

const certificationSchema = z.object({

    name: text,
    issuer: text,
    issueDate: text,
    expiryDate: text,
    credentialId: text,
    credentialUrl: text

});


// Achievements

const achievementSchema = z.object({

    title: text,
    description: text,
    issuer: text,
    date: text,
    url: text

});


// Languages

const languageSchema = z.object({

    language: text,
    proficiency: text

});


// Publications

const publicationSchema = z.object({

    title: text,
    publisher: text,
    date: text,
    description: text,
    url: text

});


// Additional Resume Sections

const additionalSectionSchema = z.object({

    heading: text,
    content: textArray

});


// Complete Resume Schema

export const resumeSchema = z.object({

    personalInformation: personalInformationSchema,

    socialLinks: socialLinksSchema,

    summary: text,

    education: z.array(educationSchema),

    skills: skillsSchema,

    projects: z.array(projectSchema),

    experience: z.array(experienceSchema),

    internships: z.array(experienceSchema),

    certifications: z.array(certificationSchema),

    achievements: z.array(achievementSchema),

    languages: z.array(languageSchema),

    publications: z.array(publicationSchema),

    interests: textArray,

    additionalSections: z.array(
        additionalSectionSchema
    )

});