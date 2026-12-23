import mammoth from "mammoth";

export const extractDOCXText = async (file) => {

    const arrayBuffer = await file.arrayBuffer();

    const result = await mammoth.extractRawText({
        arrayBuffer: arrayBuffer
    });

    const text = result.value.trim();

    if (!text) {

        throw new Error(
            "No readable text found in DOCX resume"
        );

    }

    return text;
};