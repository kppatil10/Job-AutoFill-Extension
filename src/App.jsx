import { useState, useRef, useMemo } from "react";
import Header from "./components/Header";
import ProfileForm from "./components/ProfileForm";
import PageScanner from "./components/PageScanner";
import ResumeUpload from "./components/ResumeUpload";
import { parseResume } from "./utils/resume/resumeParser";
import { extractResumeInformation } from "./utils/resume/extraction/informationExtractor";
import AIExtraction from "./components/AIExtraction";
import { mergeProfiles } from "./utils/resume/merge/mergeProfiles";
import { verifyProfile } from "./utils/resume/verification/verifyProfile";
import { mapCandidateProfile } from "./utils/resume/mapping/candidateProfileMapper";
import CandidateProfilePreview from "./components/CandidateProfilePreview";

function App() {

    const [activeTab, setActiveTab] = useState("profile");

    const [resumeText, setResumeText] = useState("");
    const [isParsing, setIsParsing] = useState(false);
    const [parseError, setParseError] = useState("");
    const [extractedProfile, setExtractedProfile] = useState(null);
    const [aiProfile, setAiProfile] = useState(null);
    const [profileFillRequest, setProfileFillRequest] = useState(null);

    const parseRequestRef = useRef(0);

    const handleResumeSelect = async (file) => {

        const requestId = ++parseRequestRef.current;

        setResumeText("");
        setParseError("");
        setExtractedProfile(null);
        setIsParsing(false);
        setAiProfile(null);

        if (!file) return;

        try {

            setIsParsing(true);

            const text = await parseResume(file);

            if (requestId !== parseRequestRef.current) {
                return;
            }

            setResumeText(text);

            const information =
                extractResumeInformation(text);

            setExtractedProfile(information);

        } catch (error) {

            if (requestId !== parseRequestRef.current) {
                return;
            }

            setParseError(
                error.message ||
                "Failed to process resume"
            );

        } finally {

            if (requestId === parseRequestRef.current) {

                setIsParsing(false);
            }
        }
    };

    const mergedProfile = useMemo(() => {

        if (!extractedProfile && !aiProfile) {
            return null;
        }

        return mergeProfiles(
            extractedProfile,
            aiProfile
        );

    }, [extractedProfile, aiProfile]);


    const verifiedProfile = useMemo(() => {

        if (!mergedProfile) {
            return null;
        }

        return verifyProfile(
            mergedProfile,
            resumeText
        );

    }, [mergedProfile, resumeText]);

    const mappedProfile = useMemo(() => {

        if (!verifiedProfile) {
            return null;
        }

        return mapCandidateProfile(verifiedProfile);

    }, [verifiedProfile]);

    const handleFillProfile = (mappedProfile) => {

        if (!mappedProfile?.candidateProfile) {
            return;
        }

        setProfileFillRequest({

            id: crypto.randomUUID(),

            candidateProfile:
                mappedProfile.candidateProfile,

            metadata:
                mappedProfile.metadata

        });

    };

    return (
        <div className="w-[380px] bg-slate-50">

            <Header />

            <ResumeUpload
                onResumeSelect={handleResumeSelect}
            />

            {isParsing && (

                <p className="text-indigo-600 text-sm my-2">
                    Extracting resume text...
                </p>

            )}

            {parseError && (

                <p className="text-red-600 text-sm my-2">
                    {parseError}
                </p>

            )}

            {resumeText && (

                <div className="border rounded-xl p-3 my-3">

                    <h2 className="font-semibold mb-2">
                        Extracted Resume Text
                    </h2>

                    <p className="text-green-600 text-sm mb-2">
                        Text extracted successfully
                    </p>

                    <textarea
                        value={resumeText}
                        readOnly
                        rows={12}
                        className="w-full border rounded-lg p-2 text-sm"
                    />

                    <p className="text-xs text-gray-500 mt-2">
                        {resumeText.length} characters extracted
                    </p>

                </div>

            )}

            {resumeText && !isParsing && (

                <AIExtraction
                    resumeText={resumeText}
                    onAIResult={setAiProfile}
                />

            )}

            {extractedProfile && (

                <div className="mt-4 rounded-lg border p-3">

                    <h2 className="mb-3 text-lg font-semibold">
                        Extracted Resume Information
                    </h2>

                    <pre className="
            max-h-96
            overflow-auto
            whitespace-pre-wrap
            break-words
            rounded-lg
            bg-slate-100
            p-3
            text-xs
            text-slate-800
            dark:bg-slate-800
            dark:text-slate-100
        ">

                        {JSON.stringify(
                            extractedProfile,
                            null,
                            2
                        )}

                    </pre>

                </div>

            )}

            {mergedProfile && (

                <div className="mt-4 rounded-lg border p-4">

                    <h2 className="mb-2 text-lg font-semibold">

                        Unified Candidate Profile

                    </h2>

                    <p className="mb-2 text-sm text-slate-500">

                        Extraction method:{" "}

                        {mergedProfile.metadata.extractionMethod}

                    </p>

                    <p className="mb-3 text-sm">

                        Conflicts detected:{" "}

                        {mergedProfile.metadata.conflicts.length}

                    </p>

                    <pre className="
            max-h-96 overflow-auto
            whitespace-pre-wrap
            break-words rounded-lg
            bg-slate-100 p-3 text-xs
            text-slate-800
            dark:bg-slate-800
            dark:text-slate-100
        ">

                        {JSON.stringify(mergedProfile, null, 2)}

                    </pre>

                </div>

            )}

            {verifiedProfile && (

                <div className="mt-4 rounded-lg border p-4">

                    <h2 className="mb-3 text-lg font-semibold">

                        Profile Verification

                    </h2>

                    <p className="text-sm">

                        Status:{" "}

                        {verifiedProfile.metadata.verification.status}

                    </p>

                    <p className="text-sm">

                        Errors:{" "}

                        {verifiedProfile.metadata.verification.errorCount}

                    </p>

                    <p className="text-sm">

                        Warnings:{" "}

                        {verifiedProfile.metadata.verification.warningCount}

                    </p>


                    {verifiedProfile.metadata.verification.warnings.map(
                        (warning, index) => (

                            <div
                                key={index}
                                className={`mt-3 rounded-lg border p-3 text-sm ${warning.severity === "error"
                                    ? "border-red-300 text-red-600"
                                    : "border-amber-300 text-amber-600"
                                    }`}
                            >

                                <p className="font-semibold">

                                    {warning.field}

                                </p>

                                <p>{warning.value}</p>

                                <p>{warning.message}</p>

                            </div>

                        )
                    )}


                    <pre className="
            mt-4 max-h-96 overflow-auto
            whitespace-pre-wrap break-words
            rounded-lg bg-slate-100 p-3
            text-xs text-slate-800
            dark:bg-slate-800 dark:text-slate-100
        ">

                        {JSON.stringify(verifiedProfile, null, 2)}

                    </pre>

                </div>

            )}

            {mappedProfile && (
                <CandidateProfilePreview
                    mappedProfile={mappedProfile}
                    onFillProfile={handleFillProfile}
                />
            )}

            <div className="flex border-b border-gray-200">

                <button
                    onClick={() => setActiveTab("profile")}
                    className={`flex-1 p-3 ${activeTab === "profile"
                        ? "border-b-2 border-indigo-600 text-indigo-600"
                        : "text-gray-500"
                        }`}
                >
                    My Profile
                </button>

                <button
                    onClick={() => setActiveTab("scanner")}
                    className={`flex-1 p-3 ${activeTab === "scanner"
                        ? "border-b-2 border-indigo-600 text-indigo-600"
                        : "text-gray-500"
                        }`}
                >
                    Page Scanner
                </button>

            </div>

            {activeTab === "profile"
                ? <ProfileForm 
                    profileFillRequest={profileFillRequest}
                />
                : <PageScanner />
            }

        </div>
    );
}

export default App;