export const hasValue = (value) => {

    if (value === null || value === undefined) {
        return false;
    }

    if (typeof value === "string") {
        return value.trim().length > 0;
    }

    if (Array.isArray(value)) {
        return value.length > 0;
    }

    return true;
};

export const normalizeValue = (value) => {

    return String(value ?? "")
        .trim()
        .toLowerCase();

};

export const normalizePhone = (phone = "") => {

    return String(phone ?? "")
        .replace(/[\s().-]/g, "");

};


export const normalizeURL = (value = "") => {

    const text = String(value ?? "").trim();

    if (!text) {
        return "";
    }

    try {

        const url = new URL(
            /^https?:\/\//i.test(text)
                ? text
                : `https://${text}`
        );

        const hostname = url.hostname
            .toLowerCase()
            .replace(/^www\./, "");

        const pathname = url.pathname
            .replace(/\/+$/, "");

        return (
            hostname +
            pathname +
            url.search +
            url.hash
        );

    } catch {

        return text;

    }

};


export const normalizeNumericValue = (value) => {

    const text = String(value ?? "").trim();

    if (!text) {
        return "";
    }

    const number = Number(text);

    return Number.isFinite(number)
        ? String(number)
        : text;

};


export const normalizeFieldValue = (field, value) => {

    switch (field) {

        case "phone":
            return normalizePhone(value);

        case "linkedin":
        case "github":
        case "leetcode":
        case "portfolio":
            return normalizeURL(value);

        case "education.percentage":
            return normalizeNumericValue(
                String(value ?? "").replace(/%$/, "")
            );

        case "education.cgpa":
            return normalizeNumericValue(value);

        default:
            return normalizeValue(value)
                .replace(/\s+/g, " ");

    }

};


export const pickValue = (preferred, fallback) => {

    if (hasValue(preferred)) {
        return preferred;
    }

    if (hasValue(fallback)) {
        return fallback;
    }

    return "";

};


export const mergeUniqueArrays = (...arrays) => {

    const values = arrays.flat();

    const unique = new Map();

    for (const value of values) {

        if (typeof value !== "string" || !hasValue(value)) {
            continue;
        }

        const key = normalizeValue(value);

        if (!unique.has(key)) {

            unique.set(key, value.trim());

        }
    }

    return Array.from(unique.values());

};