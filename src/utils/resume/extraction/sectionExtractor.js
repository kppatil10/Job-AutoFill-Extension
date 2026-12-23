export const SECTION_HEADINGS = {

    summary: [
        "summary",
        "professional summary",
        "career objective",
        "objective",
        "about me",
        "profile"
    ],

    contact: [
        "contact",
        "contact information",
        "personal details"
    ],

    education: [
        "education",
        "academic background",
        "academic qualifications",
        "educational qualifications"
    ],

    skills: [
        "skills",
        "technical skills",
        "technical expertise",
        "technologies",
        "core competencies"
    ],

    experience: [
        "experience",
        "work experience",
        "professional experience",
        "internship",
        "internships",
        "employment history"
    ],

    projects: [
        "projects",
        "personal projects",
        "academic projects",
        "technical projects"
    ],

    certifications: [
        "certifications",
        "certificates",
        "courses and certifications"
    ],

    achievements: [
        "achievements",
        "awards",
        "honors and awards"
    ],

    languages: [
        "languages",
        "languages known"
    ],

    achievementsAndCertifications: [
        "achievements & certifications",
        "achievements and certifications",
        "certifications & achievements"
    ],

    hyperlinks: [
        "hyperlinks"
    ],

    interests: [
        "interests",
        "hobbies"
    ]
};


export const identifySection = (line) => {

    const normalized = line
        .toLowerCase()
        .replace(/[:\-–—]+$/, "")
        .trim();

    for (const [section, headings] of Object.entries(
        SECTION_HEADINGS
    )) {

        if (headings.includes(normalized)) {

            return section;
        }
    }

    return null;
};


export const extractSections = (text) => {

    const sections = {
        header: []
    };

    let currentSection = "header";

    const lines = text.split("\n");

    for (const line of lines) {

        const trimmedLine = line.trim();

        if (!trimmedLine) continue;

        const detectedSection =
            identifySection(trimmedLine);

        if (detectedSection) {

            currentSection = detectedSection;

            if (!sections[currentSection]) {

                sections[currentSection] = [];
            }

            continue;
        }

        sections[currentSection].push(trimmedLine);
    }

    return Object.fromEntries(

        Object.entries(sections).map(
            ([key, value]) => [
                key,
                value.join("\n")
            ]
        )
    );
};