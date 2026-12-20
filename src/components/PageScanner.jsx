import { useState } from "react";
import { scanPage } from "../utils/scanner";
import { getProfile } from "../utils/storage";
import { mapFieldsToProfile } from "../utils/mapper";
import { autofillPage } from "../utils/autofill";
import { highlightFields, clearHighlights } from "../utils/highlighter";

function PageScanner() {

    const [fields, setFields] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [filling, setFilling] = useState(false);
    const [report, setReport] = useState(null);
    const [highlighting, setHighlighting] = useState(false);
    const [summary, setSummary] = useState(null);

    const handleScan = async () => {

        setLoading(true);
        setMessage("");
        setFields([]);

        try {

            const profile = await getProfile();

            if (!profile) {

                setMessage("Please save your profile first.");
                return;

            }

            const detectedFields = await scanPage();

            const mappedFields = mapFieldsToProfile(
                detectedFields,
                profile
            );

            setFields(mappedFields);

            const matchedCount = mappedFields.filter(
                field => field.status === "matched"
            ).length;

            setMessage(
                `${matchedCount} of ${mappedFields.length} fields matched`
            );

        } catch (error) {

            console.error(error);
            setMessage("Unable to scan and map fields.");

        } finally {

            setLoading(false);

        }
    };

    const handleAutofill = async () => {

        setFilling(true);
        setMessage("");
        setReport(null);

        try {

            const profile = await getProfile();

            if (!profile) {
                setMessage("Please save your profile first.");
                return;
            }

            // Scan the webpage again for fresh data

            const detectedFields = await scanPage();

            const mappedFields = mapFieldsToProfile(
                detectedFields,
                profile
            );

            // Fill matched fields

            const result = await autofillPage(mappedFields);

            setReport(result);

            // Scan again to update the field statuses

            const updatedFields = await scanPage();

            const updatedMapping = mapFieldsToProfile(
                updatedFields,
                profile
            );

            setFields(updatedMapping);

            const highlightResult = await highlightFields();

            setSummary(highlightResult);

            setMessage(
                `Autofill completed: ${result.filled} fields filled.`
            );

        } catch (error) {

            console.error("Autofill error:", error);

            setMessage(`Autofill failed: ${error.message}`);

        } finally {

            setFilling(false);

        }

    };

    const handleHighlight = async () => {

        setHighlighting(true);
        setMessage("");

        try {

            const result = await highlightFields();

            setSummary(result);

            setMessage(
                `${result.requiredEmpty} required fields remaining.`
            );

        } catch (error) {

            console.error(error);

            setMessage(
                `Highlight failed: ${error.message}`
            );

        } finally {

            setHighlighting(false);

        }

    };

    const handleClearHighlights = async () => {

        setHighlighting(true);

        try {

            await clearHighlights();

            setSummary(null);

            setMessage("Highlights removed.");

        } catch (error) {

            console.error(error);

            setMessage(error.message);

        } finally {

            setHighlighting(false);

        }

    };

    return (
        <div className="p-4">

            <h2 className="text-xl font-bold mb-3">
                Page Scanner
            </h2>

            <button
                onClick={handleScan}
                disabled={loading || filling || highlighting}
                className="w-full bg-indigo-600 text-white
                           rounded-lg p-3 disabled:opacity-50"
            >
                {loading ? "Scanning..." : "Scan Page"}
            </button>

            <button
                onClick={handleAutofill}
                disabled={filling || loading || highlighting}
                className="w-full mt-2 bg-green-600 text-white
               rounded-lg p-3 disabled:opacity-50"
            >
                {filling ? "Filling..." : "Autofill Form"}
            </button>

            <div className="grid grid-cols-2 gap-2 mt-2">

                <button
                    onClick={handleHighlight}
                    disabled={loading || filling || highlighting}
                    className="bg-amber-500 text-white
                   rounded-lg p-2 disabled:opacity-50"
                >
                    {highlighting ? "Processing..." : "Highlight Fields"}
                </button>

                <button
                    onClick={handleClearHighlights}
                    disabled={loading || filling || highlighting}
                    className="border border-gray-300
                   rounded-lg p-2 disabled:opacity-50"
                >
                    Clear Highlights
                </button>

            </div>

            {message && (
                <p className="my-3 text-sm">
                    {message}
                </p>
            )}

            {report && (

                <div className="grid grid-cols-3 gap-2 my-3">

                    <div className="bg-green-100 rounded-lg p-2 text-center">

                        <p className="text-xl font-bold text-green-700">
                            {report.filled}
                        </p>

                        <p className="text-xs">Filled</p>

                    </div>

                    <div className="bg-yellow-100 rounded-lg p-2 text-center">

                        <p className="text-xl font-bold text-yellow-700">
                            {report.skipped}
                        </p>

                        <p className="text-xs">Skipped</p>

                    </div>

                    <div className="bg-red-100 rounded-lg p-2 text-center">

                        <p className="text-xl font-bold text-red-700">
                            {report.failed}
                        </p>

                        <p className="text-xs">Failed</p>

                    </div>

                </div>

            )}

            {summary && (

                <div className="border rounded-lg p-3 my-3">

                    <div className="flex justify-between mb-2">

                        <h3 className="font-semibold">
                            Application Progress
                        </h3>

                        <span className="font-bold text-green-600">

                            {summary.completionPercentage}%

                        </span>

                    </div>

                    <div className="w-full bg-gray-200
                        rounded-full h-3">

                        <div
                            className="bg-green-500 h-3
                           rounded-full transition-all"
                            style={{
                                width: `${summary.completionPercentage}%`
                            }}
                        />

                    </div>

                    <p className="text-sm text-gray-500 mt-2">

                        {summary.completed} of {summary.total}
                        {" "}fields completed

                    </p>

                    <div className="grid grid-cols-2 gap-2 mt-3">

                        <div className="bg-red-50 rounded-lg p-2">

                            <p className="text-red-600 font-bold">

                                {summary.requiredEmpty}

                            </p>

                            <p className="text-xs">
                                Required Remaining
                            </p>

                        </div>

                        <div className="bg-amber-50 rounded-lg p-2">

                            <p className="text-amber-600 font-bold">

                                {summary.optionalEmpty}

                            </p>

                            <p className="text-xs">
                                Optional Remaining
                            </p>

                        </div>

                    </div>

                </div>

            )}

            <div className="space-y-2 max-h-80 overflow-y-auto">

                {fields.map((field, index) => (

                    <div
                        key={index}
                        className="border border-gray-200
                                   rounded-lg p-3 bg-white"
                    >

                        <h3 className="font-semibold">
                            {field.label ||
                                field.ariaLabel ||
                                field.name ||
                                field.placeholder ||
                                field.id ||
                                "Unknown Field"}
                        </h3>

                        <p className="text-sm text-gray-500">
                            Type: {field.type}
                        </p>

                        <p className="text-sm text-gray-500">
                            Name: {field.name || "N/A"}
                        </p>

                        <p className="text-sm text-gray-500">
                            Required: {field.required ? "Yes" : "No"}
                        </p>

                        <p className="text-sm">
                            Profile Key: {field.profileKey || "Unknown"}
                        </p>

                        <p className="text-sm">
                            Match Score: {field.score}/100
                        </p>

                        {field.status === "matched" && (

                            <p className="text-green-600 text-sm">
                                Suggested: {field.suggestedValue}
                            </p>

                        )}

                        <p className={`text-sm font-medium ${field.status === "matched"
                            ? "text-green-600"
                            : field.status === "already-filled"
                                ? "text-blue-600"
                                : "text-amber-600"
                            }`}>

                            {field.status}

                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default PageScanner;