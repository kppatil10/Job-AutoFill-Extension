import { useState, useRef, useEffect } from "react";

import { extractResumeWithAI } from "../services/aiService";


const AIExtraction = ({ resumeText, onAIResult}) => {

    const [consent, setConsent] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const [aiResult, setAiResult] = useState(null);

    const [error, setError] = useState("");

    const requestRef = useRef(null);


    useEffect(() => {

        setConsent(false);
        setAiResult(null);
        onAIResult?.(null);
        setError("");
        setIsLoading(false);

        return () => {

            requestRef.current?.abort();

            requestRef.current = null;

        };

    }, [resumeText]);


    const handleAIExtraction = async () => {

        if (!consent || !resumeText || requestRef.current) {
            return;
        }

        const controller = new AbortController();

        requestRef.current = controller;

        try {

            setIsLoading(true);

            setError("");

            setAiResult(null);

            const result = await extractResumeWithAI(
                resumeText,
                consent,
                controller.signal
            );

            if (requestRef.current !== controller) {
                return;
            }

            setAiResult(result);
            onAIResult?.(result);

        } catch (error) {

            if (
                error.name === "AbortError" ||
                requestRef.current !== controller
            ) {
                return;
            }

            setError(
                error.message || "AI extraction failed"
            );

        } finally {

            if (requestRef.current === controller) {

                setIsLoading(false);

                requestRef.current = null;

            }
        }
    };


    if (!resumeText) {
        return null;
    }


    return (

        <div className="mt-4 rounded-lg border p-4">

            <h2 className="mb-2 text-lg font-semibold">
                AI Smart Extraction
            </h2>

            <p className="mb-3 text-sm text-slate-500">
                Extract detailed resume information
                using Gemini AI.
            </p>


            {/* Consent */}

            <label className="mb-4 flex items-start gap-2">

                <input
                    type="checkbox"
                    checked={consent}
                    disabled={isLoading}
                    onChange={(e) =>
                        setConsent(e.target.checked)
                    }
                />

                <span className="text-xs">
                    I agree to send my extracted resume
                    text, including personal information,
                    to Google Gemini for AI processing.
                </span>

            </label>


            {/* AI Extraction Button */}

            <button

                type="button"

                onClick={handleAIExtraction}

                disabled={!consent || isLoading}

                className="
                    w-full rounded-lg
                    bg-indigo-600 px-4 py-2
                    text-white
                    hover:bg-indigo-700
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                "

            >

                {isLoading
                    ? "Analyzing Resume..."
                    : "Extract with AI"}

            </button>


            {/* Error Message */}

            {error && (

                <div className="
                    mt-3 rounded-lg
                    bg-red-50 p-3
                    text-sm text-red-600
                ">

                    <p>{error}</p>

                    <p className="mt-1 text-xs">
                        Local extraction is still available.
                    </p>

                </div>

            )}


            {/* AI Response */}

            {aiResult && (

                <div className="mt-4">

                    <h3 className="mb-2 font-semibold">
                        AI Extracted Information
                    </h3>

                    <pre className="
                        max-h-96 overflow-auto
                        whitespace-pre-wrap
                        break-words rounded-lg
                        bg-slate-100 p-3 text-xs
                        text-slate-800
                        dark:bg-slate-800
                        dark:text-slate-100
                    ">

                        {JSON.stringify(aiResult, null, 2)}

                    </pre>

                </div>

            )}

        </div>

    );
};

export default AIExtraction;