const CandidateProfilePreview = ({ mappedProfile, onFillProfile }) => {

    if (!mappedProfile) {
        return null;
    }

    const {
        candidateProfile,
        resumeDetails,
        metadata
    } = mappedProfile;

    const fields = Object.entries(candidateProfile);

    const filledFields = fields.filter(
        ([, value]) => String(value ?? "").trim()
    ).length;

    const totalFields = fields.length;

    const completeness = totalFields
        ? Math.round((filledFields / totalFields) * 100)
        : 0;


    return (

        <div className="mt-4 rounded-lg border p-4">

            <h2 className="mb-3 text-lg font-semibold">

                Candidate Profile

            </h2>


            <div className="mb-4">

                <div className="mb-2 flex justify-between text-sm">

                    <span>Fields extracted</span>

                    <span>{completeness}%</span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-200">

                    <div
                        className="h-full rounded-full bg-indigo-600"
                        style={{ width: `${completeness}%` }}
                    />

                </div>

                <p className="mt-2 text-xs text-gray-500">

                    {filledFields} of {totalFields} fields available

                </p>

            </div>


            <div className="space-y-2">

                {fields.map(([key, value]) => (

                    <div
                        key={key}
                        className="rounded-md border p-2"
                    >

                        <p className="text-xs text-gray-500">

                            {key.replace(
                                /([a-z0-9])([A-Z])/g,
                                "$1 $2"
                            )}

                        </p>

                        <p className="break-words text-sm">

                            {value || "Not available"}

                        </p>

                    </div>

                ))}

            </div>


            <div className="mt-4 space-y-1 text-sm">

                <p>
                    Education entries: {resumeDetails.education.length}
                </p>

                <p>
                    Projects: {resumeDetails.projects.length}
                </p>

                <p>
                    Experience: {resumeDetails.experience.length}
                </p>

                <p>
                    Certifications: {resumeDetails.certifications.length}
                </p>

                <p>
                    Conflicts: {metadata.conflicts?.length ?? 0}
                </p>

                <p>
                    Verification: {
                        metadata.verification?.status ?? "Not verified"
                    }
                </p>

            </div>

            <button

                type="button"

                onClick={() => onFillProfile?.(mappedProfile)}

                className="
        mt-4 w-full rounded-lg
        bg-indigo-600 px-4 py-2
        font-medium text-white
        hover:bg-indigo-700
        transition-colors
    "

            >

                Fill My Profile

            </button>

            <p className="mt-2 text-xs text-gray-500">

                Only empty profile fields will be populated.
                Existing information will be preserved.

            </p>

        </div>



    );

};

export default CandidateProfilePreview;