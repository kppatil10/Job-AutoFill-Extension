import { useState, useRef } from "react";
import { validateResume } from "../utils/resume/fileValidator";

const ResumeUpload = ({ onResumeSelect }) => {

    const [resume, setResume] = useState(null);
    const [error, setError] = useState("");

    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {

        const file = event.target.files[0];

        if (!file) return;

        const validationError = validateResume(file);

        if (validationError) {

            setError(validationError);
            event.target.value = "";

            return;
        }

        setResume(file);
        setError("");

        onResumeSelect?.(file);
    };

    const removeResume = () => {

        setResume(null);
        setError("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }

        onResumeSelect?.(null);
    };

    return (

        <div className="border rounded-xl p-4 my-4">

            <h2 className="text-lg font-semibold">
                Import from Resume
            </h2>

            <p className="text-sm text-gray-500 mb-3">
                Automatically complete your profile
            </p>

            <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
            />

            {!resume ? (

                <div className="border-2 border-dashed rounded-lg p-5 text-center">

                    <p className="font-medium">
                        Upload your resume
                    </p>

                    <p className="text-xs text-gray-500 my-2">
                        PDF or DOCX | Max 5 MB
                    </p>

                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
                    >
                        Choose Resume
                    </button>


                    

                </div>

            ) : (

                <div className="border rounded-lg p-3">

                    <p className="font-medium break-all">
                        {resume.name}
                    </p>

                    <p className="text-sm text-gray-500">
                        {(resume.size / 1024).toFixed(2)} KB
                    </p>

                    <p className="text-green-600 text-sm my-2">
                        Resume selected successfully
                    </p>

                    <button
                        type="button"
                        onClick={removeResume}
                        className="text-red-600 text-sm"
                    >
                        Remove Resume
                    </button>

                </div>

            )}

            {error && (

                <p className="text-red-600 text-sm mt-2">
                    {error}
                </p>

            )}

        </div>
    );
};

export default ResumeUpload;