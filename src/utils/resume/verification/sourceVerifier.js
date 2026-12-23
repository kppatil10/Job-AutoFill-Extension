export const normalizeSourceText = (text = "") => {

    return String(text ?? "")
        .normalize("NFKC")
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim();

};


export const isPresentInSource = (
    value,
    resumeText
) => {

    const normalizedValue = normalizeSourceText(value);

    const normalizedSource = normalizeSourceText(resumeText);

    if (!normalizedValue) {
        return false;
    }

    return normalizedSource.includes(
        normalizedValue
    );

};


export const isPhonePresentInSource = (
    phone,
    resumeText
) => {

    const digits = String(phone ?? "")
        .replace(/\D/g, "");

    if (!digits) {
        return false;
    }

    const candidates = String(resumeText ?? "")
        .match(/\+?\d[\d\s().-]{8,25}\d/g) || [];

    return candidates.some(candidate =>

        candidate.replace(/\D/g, "") === digits

    );

};