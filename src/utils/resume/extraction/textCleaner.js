export const cleanResumeText = (text = "") => {

    return String(text ?? "")

        .normalize("NFKC")

        .replace(/\r\n?/g, "\n")

        .replace(/[\u200B-\u200D\uFEFF]/g, "")

        .replace(/[ \t]+/g, " ")

        .replace(/ *\n */g, "\n")

        .replace(/\n{3,}/g, "\n\n")

        .trim();
};