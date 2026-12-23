import {
    isValidEmail,
    isValidPhone,
    isValidURL,
    isValidGraduationYear,
    isValidCGPA,
    isValidPercentage
} from "./fieldValidators";

import {
    normalizeSkills
} from "./skillNormalizer";

import {
    isPresentInSource,
    isPhonePresentInSource
} from "./sourceVerifier";


export const verifyProfile = (
    profile,
    resumeText
) => {

    if (!profile) {
        return null;
    }

    const verified = structuredClone(profile);

    const warnings = [];


    const addWarning = (
        field,
        value,
        message,
        severity = "warning"
    ) => {

        warnings.push({

            field,
            value,
            message,
            severity

        });

    };


    const personal = verified.personalInformation;


    // Email validation

    if (personal.email) {

        if (!isValidEmail(personal.email)) {

            addWarning(
                "email",
                personal.email,
                "Invalid email format",
                "error"
            );

        } else if (
            !isPresentInSource(
                personal.email,
                resumeText
            )
        ) {

            addWarning(
                "email",
                personal.email,
                "Email not found in resume text"
            );

        }

    }


    // Phone validation

    if (personal.phone) {

        if (!isValidPhone(personal.phone)) {

            addWarning(
                "phone",
                personal.phone,
                "Invalid phone number format",
                "error"
            );

        } else if (
            !isPhonePresentInSource(
                personal.phone,
                resumeText
            )
        ) {

            addWarning(
                "phone",
                personal.phone,
                "Phone number not found in resume text"
            );

        }

    }


    // Full name verification

    if (
        personal.fullName &&
        !isPresentInSource(
            personal.fullName,
            resumeText
        )
    ) {

        addWarning(
            "fullName",
            personal.fullName,
            "Full name not found in resume text"
        );

    }


    // Social link validation

    for (const [field, value] of Object.entries(
        verified.socialLinks
    )) {

        if (
            typeof value !== "string" ||
            !value.trim()
        ) {
            continue;
        }

        if (!isValidURL(value)) {

            addWarning(
                field,
                value,
                "Invalid URL",
                "error"
            );

        }

    }


    // Education verification

    verified.education.forEach((item, index) => {

        if (
            item.graduationYear &&
            !isValidGraduationYear(item.graduationYear)
        ) {

            addWarning(
                `education[${index}].graduationYear`,
                item.graduationYear,
                "Invalid graduation year",
                "error"
            );

        }


        if (item.cgpa) {

            if (!item.cgpaScale) {

                addWarning(
                    `education[${index}].cgpa`,
                    item.cgpa,
                    "CGPA scale is missing"
                );

            } else if (
                !isValidCGPA(
                    item.cgpa,
                    item.cgpaScale
                )
            ) {

                addWarning(
                    `education[${index}].cgpa`,
                    item.cgpa,
                    "CGPA exceeds scale or is invalid",
                    "error"
                );

            }

        }


        if (
            item.percentage &&
            !isValidPercentage(item.percentage)
        ) {

            addWarning(
                `education[${index}].percentage`,
                item.percentage,
                "Invalid percentage",
                "error"
            );

        }

    });


    // Normalize categorized skills

    for (const category of Object.keys(
        verified.skills
    )) {

        verified.skills[category] = normalizeSkills(
            verified.skills[category]
        );

    }


    // Normalize combined skills

    verified.allSkills = normalizeSkills(
        Object.values(verified.skills).flat()
    );


    // Verify project names and URLs

    verified.projects.forEach((project, index) => {

        if (
            project.name &&
            !isPresentInSource(
                project.name,
                resumeText
            )
        ) {

            addWarning(
                `projects[${index}].name`,
                project.name,
                "Project name not found in resume text"
            );

        }

        for (const field of ["githubUrl", "liveUrl"]) {

            if (
                project[field] &&
                !isValidURL(project[field])
            ) {

                addWarning(
                    `projects[${index}].${field}`,
                    project[field],
                    "Invalid project URL",
                    "error"
                );

            }

        }

    });


    // Verification metadata

    verified.metadata = {

        ...verified.metadata,

        verification: {

            status: warnings.length === 0
                ? "passed"
                : "needs_review",

            warnings,

            errorCount: warnings.filter(
                item => item.severity === "error"
            ).length,

            warningCount: warnings.filter(
                item => item.severity === "warning"
            ).length,

            verifiedAt: new Date().toISOString()

        }

    };


    return verified;

};