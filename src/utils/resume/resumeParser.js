import { extractPDFText } from "./pdfParser";
import { extractDOCXText } from "./docxParser";
import { validateResume } from "./fileValidator";

export const parseResume = async (file) => {

    const validationError = validateResume(file);

    if (validationError) {

        throw new Error(validationError);

    }

    const fileName = file.name.toLowerCase();

    if (fileName.endsWith(".pdf")) {

        return await extractPDFText(file);

    }

    if (fileName.endsWith(".docx")) {

        return await extractDOCXText(file);

    }

    throw new Error("Unsupported resume format");
};