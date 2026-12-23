import { RESUME_PATTERNS } from "./patterns";


const normalizeUrl = (url = "") => {

    if (!url) return "";

    const cleaned = url.replace(/[.,;:!?)\]]+$/, "");

    return /^https?:\/\//i.test(cleaned)
        ? cleaned
        : `https://${cleaned}`;
};


export const extractEmail = (text) => {

    return text.match(
        RESUME_PATTERNS.email
    )?.[0] || "";
};


export const extractPhone = (text) => {

    const matches = text.match(
        RESUME_PATTERNS.phone
    ) || [];

    for (const match of matches) {

        const digits = match.replace(/\D/g, "");

        if (digits.length >= 10 && digits.length <= 15) {

            return match.trim().startsWith("+")
                ? `+${digits}`
                : digits;
        }
    }

    return "";
};


export const extractLinkedIn = (text) => {

    const match = text.match(
        RESUME_PATTERNS.linkedin
    );

    return normalizeUrl(match?.[0] || "");
};


export const extractGitHub = (text) => {

    const matches = text.match(
        RESUME_PATTERNS.github
    ) || [];

    for (const match of matches) {

        const url = normalizeUrl(match);

        try {

            const parsedUrl = new URL(url);

            const parts = parsedUrl.pathname

                .split("/")

                .filter(Boolean);

            if (parts.length === 1) {

                return url;

            }

        } catch {

            continue;

        }
    }

    return "";
};

export const extractLeetCode = (text) => {

    const match = text.match(
        RESUME_PATTERNS.leetcode
    );

    return normalizeUrl(match?.[0] || "");
};


export const extractPortfolio = (text) => {

    const labeledMatch = text.match(
        /(?:portfolio|personal\s+website|website)\s*[:=-]?\s*((?:https?:\/\/|www\.)[^\s<>"']+)/i
    );

    if (!labeledMatch) return "";

    const url = normalizeUrl(labeledMatch[1]);

    try {

        const hostname = new URL(url).hostname;

        const excludedDomains = [
            "linkedin.com",
            "github.com",
            "leetcode.com",
            "hackerrank.com",
            "youtube.com",
            "drive.google.com"
        ];

        const excluded = excludedDomains.some(
            domain =>
                hostname === domain ||
                hostname.endsWith(`.${domain}`)
        );

        return excluded ? "" : url;

    } catch {

        return "";
    }
};


export const extractContact = (text) => {

    return {
        email: extractEmail(text),
        phone: extractPhone(text),
        linkedin: extractLinkedIn(text),
        github: extractGitHub(text),
        leetcode: extractLeetCode(text),
        portfolio: extractPortfolio(text)
    };
};