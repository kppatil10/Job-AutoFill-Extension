import { RESUME_PATTERNS } from "./patterns";


export const extractCGPA = (text) => {

    const match = text.match(
        RESUME_PATTERNS.cgpa
    );

    if (!match) return "";

    const value = Number(match[1]);

    const scale = match[2]
        ? Number(match[2])
        : 10;

    if (
        scale <= 0 ||
        scale > 10 ||
        value < 0 ||
        value > scale
    ) {

        return "";
    }

    return match[1];
};


export const extractPercentage = (text) => {

    const match = text.match(
        RESUME_PATTERNS.percentage
    );

    if (!match) return "";

    const value = Number(match[1]);

    return value >= 0 && value <= 100
        ? match[1]
        : "";
};

export const extractGraduationYear = (text) => {

    // Priority 1: Explicit graduation year

    const labeledYear = text.match(
        RESUME_PATTERNS.graduationYear
    );

    if (labeledYear) {

        return labeledYear[1];
    }


    // Priority 2: Expected graduation year

    const expectedYear = text.match(
        /\b(?:expected|graduating|passing)\s*[:=-]?\s*((?:19|20)\d{2})\b/i
    );

    if (expectedYear) {

        return expectedYear[1];
    }


    // Priority 3: Education date range

    const dateRangePattern =
        /\b((?:19|20)\d{2})\s*[-–—]\s*(?:(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s+)?((?:19|20)\d{2})\b/gi;


    const ranges = [...text.matchAll(dateRangePattern)];

    const validYears = ranges

        .filter(match => {

            const startYear = Number(match[1]);

            const endYear = Number(match[2]);

            return (
                endYear >= startYear &&
                endYear - startYear <= 10
            );
        })

        .map(match => Number(match[2]));


    if (validYears.length > 0) {

        return String(Math.max(...validYears));
    }

    return "";
};

export const extractEducation = (text) => {

    return {
        cgpa: extractCGPA(text),
        percentage: extractPercentage(text),
        graduationYear: extractGraduationYear(text)
    };
};