export const isValidEmail = (email) => {

    if (typeof email !== "string") {
        return false;
    }

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email.trim());

};


export const isValidPhone = (phone) => {

    if (typeof phone !== "string") {
        return false;
    }

    const normalized = phone
        .replace(/[\s().-]/g, "");

    return /^\+?\d{10,15}$/.test(normalized);

};


export const isValidURL = (value) => {

    try {

        const url = new URL(value);

        return (
            ["https:", "http:"].includes(url.protocol) &&
            Boolean(url.hostname) &&
            !url.username &&
            !url.password
        );

    } catch {

        return false;

    }

};


export const isValidGraduationYear = (year) => {

    if (!/^\d{4}$/.test(String(year))) {
        return false;
    }

    const value = Number(year);

    const currentYear = new Date().getFullYear();

    return (
        value >= 1950 &&
        value <= currentYear + 10
    );

};


export const isValidCGPA = (cgpa, scale) => {

    if (!String(cgpa ?? "").trim()) {
        return false;
    }

    const value = Number(cgpa);

    const maxScale = Number(scale);

    return (
        Number.isFinite(value) &&
        Number.isFinite(maxScale) &&
        maxScale > 0 &&
        value >= 0 &&
        value <= maxScale
    );

};


export const isValidPercentage = (percentage) => {

    if (!String(percentage ?? "").trim()) {
        return false;
    }

    const value = Number(percentage);

    return (
        Number.isFinite(value) &&
        value >= 0 &&
        value <= 100
    );

};