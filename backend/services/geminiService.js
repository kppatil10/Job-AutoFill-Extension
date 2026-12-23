import {
    ai,
    GEMINI_MODEL
} from "../config/gemini.js";

import {
    createResumePrompt
} from "../prompts/resumePrompt.js";

import {
    resumeSchema
} from "../schemas/resumeSchema.js";

import { retryRequest } from "../utils/retry.js";


export const parseResumeWithAI = async (resumeText) => {

    // Step 1: Generate prompt

    const prompt = createResumePrompt(resumeText);


    // Step 2: Call Gemini

    const response = await retryRequest(() =>

        ai.interactions.create({
            model: GEMINI_MODEL,
            input: prompt
        })

    );


    // Step 3: Extract response text

    const result = response.output_text;

    if (!result?.trim()) {

        throw new Error(
            "Gemini returned an empty response"
        );

    }


    // Step 4: Remove accidental Markdown fences

    const cleanedResult = result
        .trim()
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/, "")
        .trim();


    // Step 5: Convert JSON string into object

    let parsedData;

    try {

        parsedData = JSON.parse(cleanedResult);

    } catch {

        throw new Error(
            "Gemini returned invalid JSON"
        );

    }


    // Step 6: Validate the response
    console.time("Schema Validation");
    const validation = resumeSchema.safeParse(
        parsedData
    );
    console.timeEnd("Schema Validation");

    if (!validation.success) {

        console.error(

            "Resume schema validation failed:",

            validation.error.issues.map(issue => ({

                path: issue.path.join("."),

                code: issue.code

            }))

        );

        throw new Error(
            "AI response does not match resume schema"
        );

    }


    // Step 7: Return validated object

    return validation.data;

};