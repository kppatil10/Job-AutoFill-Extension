export const normalizeText = (text = "") => {

    return String(text ?? "")
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2") //Convert camelCase into separate words
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ") //It replaces characters other than lowercase letters and digits with spaces.
        .trim()
        .replace(/\s+/g, " "); //\s represents whitespace, and + means one or more occurrences.
};

/*
Regex expression	Meaning
[a-z0-9]	        Lowercase letter or digit
[A-Z]	            Uppercase letter
()	                Capturing group
g	                Match all occurrences
$1	                First captured group
$2	                Second captured group
*/

export const FIELD_KEYWORDS = {

    firstName: [
        "first name",
        "given name",
        "fname"
    ],

    lastName: [
        "last name",
        "surname",
        "family name",
        "lname"
    ],

    fullName: [
        "full name",
        "candidate name",
        "applicant name",
        "your name"
    ],

    email: [
        "email",
        "email address",
        "mail id",
        "e mail"
    ],

    phone: [
        "phone",
        "mobile",
        "mobile number",
        "mobile no",
        "phone number",
        "contact number",
        "contact no",
        "telephone",
        "tel"

    ],

    city: [
        "city",
        "current city",
        "town"
    ],

    college: [
        "college",
        "university",
        "institution",
        "college name",
        "university name"
    ],

    degree: [
        "degree",
        "qualification",
        "degree name"
    ],

    branch: [
        "branch",
        "specialization",
        "major",
        "field of study"
    ],

    graduationYear: [
        "graduation year",
        "passing year",
        "year of passing",
        "completion year"
    ],

    cgpa: [
        "cgpa",
        "gpa",
        "grade point average"
    ],

    skills: [
        "skills",
        "technical skills",
        "key skills"
    ],

    github: [
        "github",
        "github url",
        "github profile"
    ],

    linkedin: [
        "linkedin",
        "linkedin url",
        "linkedin profile"
    ],

    portfolio: [
        "portfolio",
        "portfolio url",
        "personal website"
    ]
};

const containsPhrase = (text, keyword) => {
    return ` ${text} `.includes(` ${keyword} `);
};

// Matching algorithm

export const matchField = (field) => {

    const attributes = [

        { text: field.autocomplete, weight: 100 },

        { text: field.label, weight: 90 },

        { text: field.ariaLabel, weight: 85 },

        { text: field.name, weight: 75 },

        { text: field.type, weight: 70 },

        { text: field.placeholder, weight: 60 },

        { text: field.id, weight: 50 }

    ].map(attribute => ({
        ...attribute,
        text: normalizeText(attribute.text)
    }));

    const scores = [];

    for (const [key, keywords] of
        Object.entries(FIELD_KEYWORDS)) {

        let bestScore = 0;

        for (const keyword of keywords) {

            const normalizedKeyword =
                normalizeText(keyword);

            for (const attribute of attributes) {

                if (!attribute.text) continue;

                let score = 0;

                if (attribute.text === normalizedKeyword) {

                    score = attribute.weight;

                } else if (
                    containsPhrase(
                        attribute.text,
                        normalizedKeyword
                    )
                ) {

                    score = attribute.weight * 0.7;

                }

                bestScore = Math.max(bestScore, score);

            }
        }

        scores.push({
            key,
            score: bestScore
        });

    }

    scores.sort((a, b) => b.score - a.score);

    const bestMatch = scores[0];
    const secondMatch = scores[1];

    if (
        !bestMatch ||
        bestMatch.score < 60 ||
        bestMatch.score - (secondMatch?.score || 0) < 10
    ) {
        return {
            key: null,
            score: bestMatch?.score || 0
        };
    }

    return bestMatch;
};


//Map Fields to Candidate Profile
export const mapFieldsToProfile = (fields, profile) => {

    const candidate = {
        ...profile,

        fullName: [
            profile.firstName,
            profile.lastName
        ].filter(Boolean).join(" ")
    };

    return fields.map(field => {

        const match = matchField(field);

        const value = match.key
            ? candidate[match.key] ?? ""
            : "";

        let status;

        if (field.hasValue) {

            status = "already-filled";

        } else if (!match.key) {

            status = "unmatched";

        } else if (String(value).trim() === "") {

            status = "missing-value";

        } else {

            status = "matched";

        }

        return {
            ...field,
            profileKey: match.key,
            score: match.score,
            suggestedValue: value,
            status
        };

    });
};