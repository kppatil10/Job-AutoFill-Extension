const ALLOWED_TYPES = [
    "application/pdf",  //PDF
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document" //DOCX
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; //5MB

export const validateResume = (file) => {

    if (!file) {
        return "Please select a resume";
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
        return "Only PDF and DOCX files are allowed";
    }

    if (file.size > MAX_FILE_SIZE) {
        return "File size must be less than or equal to 5 MB";
    }

    if (file.size === 0) {
        return "Selected file is empty";
    }

    return null;
};