import {
    hasValue,
    pickValue,
    normalizeValue,
    normalizeFieldValue,
    mergeUniqueArrays
} from "./mergeUtils";

import {
    normalizeRegexProfile
} from "./profileNormalizer";


export const mergeProfiles = (
    regexProfile,
    aiProfile = null
) => {

    const local = normalizeRegexProfile(regexProfile);

    const ai = aiProfile ?? {};

    const aiPersonal = ai.personalInformation ?? {};

    const aiSocial = ai.socialLinks ?? {};

    const conflicts = [];


    // Select a value and record disagreements

    const selectValue = (
        field,
        localValue,
        aiValue,
        preferLocal = false
    ) => {

        if (
            hasValue(localValue) &&
            hasValue(aiValue) &&
            normalizeFieldValue(field, localValue) !==
            normalizeFieldValue(field, aiValue)
        ) {

            conflicts.push({

                field,

                localValue,

                aiValue,

                preferredSource: preferLocal
                    ? "regex"
                    : "ai"

            });

        }

        return preferLocal
            ? pickValue(localValue, aiValue)
            : pickValue(aiValue, localValue);

    };


    // Personal information

    const personalInformation = {

        fullName: selectValue(
            "fullName",
            local.personalInformation.fullName,
            aiPersonal.fullName
        ),

        firstName: selectValue(
            "firstName",
            local.personalInformation.firstName,
            aiPersonal.firstName
        ),

        middleName: selectValue(
            "middleName",
            local.personalInformation.middleName,
            aiPersonal.middleName
        ),

        lastName: selectValue(
            "lastName",
            local.personalInformation.lastName,
            aiPersonal.lastName
        ),

        email: selectValue(
            "email",
            local.personalInformation.email,
            aiPersonal.email,
            true
        ),

        phone: selectValue(
            "phone",
            local.personalInformation.phone,
            aiPersonal.phone,
            true
        ),

        address: aiPersonal.address || "",
        city: aiPersonal.city || "",
        state: aiPersonal.state || "",
        country: aiPersonal.country || "",
        postalCode: aiPersonal.postalCode || ""

    };


    // Social links

    const socialLinks = {

        linkedin: selectValue(
            "linkedin",
            local.socialLinks.linkedin,
            aiSocial.linkedin,
            true
        ),

        github: selectValue(
            "github",
            local.socialLinks.github,
            aiSocial.github,
            true
        ),

        leetcode: selectValue(
            "leetcode",
            local.socialLinks.leetcode,
            aiSocial.leetcode,
            true
        ),

        portfolio: selectValue(
            "portfolio",
            local.socialLinks.portfolio,
            aiSocial.portfolio
        ),

        hackerrank: aiSocial.hackerrank || "",

        otherLinks: aiSocial.otherLinks || []

    };


    // Education

    let education = Array.isArray(ai.education)
        ? ai.education.map(item => ({ ...item }))
        : [];

    const hasLocalEducation = Object.values(
        local.education
    ).some(hasValue);

    if (education.length === 0 && hasLocalEducation) {

        education = [{

            institution: "",
            degree: "",
            branch: "",
            location: "",
            startDate: "",
            endDate: "",

            graduationYear: local.education.graduationYear,

            cgpa: local.education.cgpa,
            cgpaScale: "",

            percentage: local.education.percentage

        }];

    } else if (education.length === 1) {

        education[0] = {

            ...education[0],

            graduationYear: selectValue(
                "education.graduationYear",
                local.education.graduationYear,
                education[0].graduationYear
            ),

            cgpa: selectValue(
                "education.cgpa",
                local.education.cgpa,
                education[0].cgpa
            ),

            percentage: selectValue(
                "education.percentage",
                local.education.percentage,
                education[0].percentage
            )

        };

    }


    // Skills

    const skillCategories = {

        programmingLanguages: [],
        frontend: [],
        backend: [],
        databases: [],
        devOps: [],
        cloud: [],
        testing: [],
        tools: [],
        coreConcepts: [],
        softSkills: [],
        otherSkills: [],

        ...(ai.skills ?? {})

    };

    const aiSkills = Object.values(
        skillCategories
    ).filter(Array.isArray).flat();

    const allSkills = mergeUniqueArrays(
        aiSkills,
        local.skills
    );

    const aiSkillKeys = new Set(
        aiSkills.map(normalizeValue)
    );

    const additionalSkills = local.skills.filter(
        skill => !aiSkillKeys.has(normalizeValue(skill))
    );

    skillCategories.otherSkills = mergeUniqueArrays(
        skillCategories.otherSkills,
        additionalSkills
    );


    // Complete unified profile

    return {

        personalInformation,

        socialLinks,

        summary: ai.summary || "",

        education,

        skills: skillCategories,

        allSkills,

        projects: ai.projects || [],

        experience: ai.experience || [],

        internships: ai.internships || [],

        certifications: ai.certifications || [],

        achievements: ai.achievements || [],

        languages: ai.languages || [],

        publications: ai.publications || [],

        interests: ai.interests || [],

        additionalSections: ai.additionalSections || [],

        rawSections: local.sections,

        metadata: {

            extractionMethod: aiProfile
                ? "hybrid"
                : "regex",

            conflicts,

            extractedAt: new Date().toISOString()

        }

    };

};