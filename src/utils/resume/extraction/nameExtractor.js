const INVALID_NAME_PATTERN =
    /\b(resume|curriculum|vitae|developer|engineer|designer|student|intern|manager|analyst|consultant|architect|specialist|professional|contact|summary|education|experience|skills|projects|objective|profile)\b/i;


export const extractFullName = (text) => {

    const lines = text
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean)
        .slice(0, 8);

    for (const line of lines) {

        const words = line.split(/\s+/);

        const validWordCount =
            words.length >= 2 &&
            words.length <= 5;

        const validLength =
            line.length >= 4 &&
            line.length <= 60;

        const validCharacters =
            /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(line);

        const invalidName =
            INVALID_NAME_PATTERN.test(line);

        if (
            validWordCount &&
            validLength &&
            validCharacters &&
            !invalidName
        ) {

            return line;
        }
    }

    return "";
};


export const splitName = (fullName = "") => {

    const parts = fullName
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    if (!parts.length) {

        return {
            firstName: "",
            middleName: "",
            lastName: ""
        };
    }

    return {

        firstName: parts[0],

        middleName: parts
            .slice(1, -1)
            .join(" "),

        lastName: parts.length > 1
            ? parts[parts.length - 1]
            : ""
    };
};


export const extractName = (text) => {

    const fullName = extractFullName(text);

    return {
        fullName,
        ...splitName(fullName)
    };
};