const API_BASE_URL = "http://127.0.0.1:5000/api/ai";

export const extractResumeWithAI = async (
    resumeText,
    consent,
    signal
) => {

    if (consent !== true) {
        throw new Error("User consent is required");
    }

    const response = await fetch(
        `${API_BASE_URL}/parse-resume`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                resumeText,
                consent
            }),

            signal
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "AI extraction failed"
        );
    }

    return result.data;
};