import {
    selectPrimaryEducation
} from "./educationMapper.js";


export const mapCandidateProfile = (profile) => {

    if (!profile) {
        return null;
    }

    const personal = profile.personalInformation ?? {};

    const social = profile.socialLinks ?? {};

    const education = selectPrimaryEducation(
        profile.education
    ) ?? {};

    const skills = Array.isArray(profile.allSkills)
        ? profile.allSkills
        : [];


    const candidateProfile = {

        // Personal information

        fullName: personal.fullName ?? "",

        firstName: personal.firstName ?? "",

        middleName: personal.middleName ?? "",

        lastName: personal.lastName ?? "",

        email: personal.email ?? "",

        phone: personal.phone ?? "",


        // Address

        address: personal.address ?? "",

        city: personal.city ?? "",

        state: personal.state ?? "",

        country: personal.country ?? "",

        postalCode: personal.postalCode ?? "",


        // Social links

        linkedin: social.linkedin ?? "",

        github: social.github ?? "",

        leetcode: social.leetcode ?? "",

        portfolio: social.portfolio ?? "",

        hackerrank: social.hackerrank ?? "",


        // Primary education

        college: education.institution ?? "",

        degree: education.degree ?? "",

        branch: education.branch ?? "",

        graduationYear: education.graduationYear ?? "",

        cgpa: education.cgpa ?? "",

        cgpaScale: education.cgpaScale ?? "",

        percentage: education.percentage ?? "",


        // Additional information

        summary: profile.summary ?? "",

        skills: skills.join(", ")

    };


    return {

        candidateProfile,

        // Preserve complete structured information

        resumeDetails: {

            education: profile.education ?? [],

            categorizedSkills: profile.skills ?? {},

            projects: profile.projects ?? [],

            experience: profile.experience ?? [],

            internships: profile.internships ?? [],

            certifications: profile.certifications ?? [],

            achievements: profile.achievements ?? [],

            languages: profile.languages ?? [],

            publications: profile.publications ?? [],

            interests: profile.interests ?? [],

            additionalSections: profile.additionalSections ?? [],

            otherLinks: social.otherLinks ?? []

        },


        metadata: {

            ...profile.metadata,

            mappedAt: new Date().toISOString()

        }

    };

};