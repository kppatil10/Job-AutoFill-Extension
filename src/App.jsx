import { useState } from "react";
import Header from "./components/Header";
import ProfileForm from "./components/ProfileForm";
import PageScanner from "./components/PageScanner";

function App() {

    const [activeTab, setActiveTab] = useState("profile");

    return (
        <div className="w-[380px] bg-slate-50">

            <Header />

            <div className="flex border-b border-gray-200">

                <button
                    onClick={() => setActiveTab("profile")}
                    className={`flex-1 p-3 ${
                        activeTab === "profile"
                            ? "border-b-2 border-indigo-600 text-indigo-600"
                            : "text-gray-500"
                    }`}
                >
                    My Profile
                </button>

                <button
                    onClick={() => setActiveTab("scanner")}
                    className={`flex-1 p-3 ${
                        activeTab === "scanner"
                            ? "border-b-2 border-indigo-600 text-indigo-600"
                            : "text-gray-500"
                    }`}
                >
                    Page Scanner
                </button>

            </div>

            {activeTab === "profile"
                ? <ProfileForm />
                : <PageScanner />
            }

        </div>
    );
}

export default App;