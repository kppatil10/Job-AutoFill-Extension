import {
    parseResumeWithAI
} from "../services/geminiService.js";


export const parseResume = async (req, res) => {

    try {

        const { resumeText, consent } = req.body || {};


        if (consent !== true) {

            return res.status(400).json({

                success: false,

                message: "User consent is required"

            });

        }


        if (
            typeof resumeText !== "string" ||
            !resumeText.trim()
        ) {

            return res.status(400).json({

                success: false,

                message: "Resume text is required"

            });

        }


        if (resumeText.length > 30000) {

            return res.status(400).json({

                success: false,

                message: "Resume text is too large"

            });

        }


        const result =
            await parseResumeWithAI(resumeText);


        return res.status(200).json({

            success: true,

            data: result

        });


    } catch (error) {

        console.error(
            "Gemini request failed:",
            error.name,
            error.status
        );

        if (Number(error.status) === 503) {

            return res.status(503).json({

                success: false,

                message:
                    "Gemini AI is temporarily unavailable. Please try again later."

            });

        }


        if (Number(error.status) === 429) {

            return res.status(429).json({

                success: false,

                message: "AI usage limit reached. Try again later."

            });

        }


        return res.status(502).json({

            success: false,

            message: "AI resume extraction failed"

        });

    }
};