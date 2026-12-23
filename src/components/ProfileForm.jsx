import { useState, useEffect, useRef } from "react";
import InputField from "./InputField";
import { saveProfile, getProfile, deleteProfile } from "../utils/storage";
import {
    fillCandidateProfile,
    getBlockedFields
} from "../utils/resume/autofill/fillCandidateProfile.js";

function ProfileForm({ profileFillRequest }) {

    const [profile, setProfile] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        city: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const [fillMessage, setFillMessage] = useState("");
    const lastProcessedRequest = useRef(null);
    const [isProfileLoaded, setIsProfileLoaded] = useState(false);

    useEffect(() => {

        const loadProfile = async () => {

            try {

                const savedProfile = await getProfile();

                if (savedProfile) {

                    setProfile(prev => ({
                        ...prev,
                        ...savedProfile
                    }));

                }

            } catch (error) {

                setMessage("Failed to load profile.");

            }

        };

        loadProfile();

    }, []);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setProfile(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     console.log(profile);
    // };
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!profile.firstName.trim()) {
            setMessage("First name is required.");
            return;
        }

        if (!profile.email.trim()) {
            setMessage("Email is required.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
            setMessage("Please enter a valid email address.");
            return;
        }

        if (!/^\d{10}$/.test(profile.phone)) {
            setMessage("Enter a valid 10-digit phone number.");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            await saveProfile(profile);
            setMessage("Profile saved successfully!");

        } catch (error) {
            console.error("Storage error:", error);
            setMessage("Failed to save profile.");

        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {

        try {

            await deleteProfile();

            setProfile({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                city: ""
            });

            setMessage("Profile deleted successfully.");

        } catch (error) {

            console.error(error);
            setMessage("Failed to delete profile.");

        }
    };

    useEffect(() => {

        if (!profileFillRequest || !isProfileLoaded) {
            return;
        }

        if (
            lastProcessedRequest.current ===
            profileFillRequest.id
        ) {
            return;
        }

        const blockedFields = getBlockedFields(
            profileFillRequest.metadata
        );

        const result = fillCandidateProfile(
            profile,
            profileFillRequest.candidateProfile,
            blockedFields
        );

        lastProcessedRequest.current =
            profileFillRequest.id;

        setProfile(result.profile);

        setFillMessage(
            `${result.filledFields.length} fields populated. ` +
            `${result.skippedFields.length} fields skipped.`
        );

    }, [profileFillRequest, profile, isProfileLoaded]);

    return (
        <form onSubmit={handleSubmit} className="p-4">

            <h2 className="text-xl font-bold mb-4">
                Personal Information
            </h2>

            {fillMessage && (

                <div className="
        mb-4 rounded-lg
        border border-green-300
        bg-green-50 p-3
        text-sm text-green-700
    ">

                    {fillMessage}

                    <p className="mt-1 text-xs">
                        Review your information before saving.
                    </p>

                </div>

            )}

            <InputField
                label="First Name"
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
            />

            <InputField
                label="Last Name"
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
            />

            <InputField
                label="Email"
                name="email"
                type="email"
                value={profile.email}
                onChange={handleChange}
            />

            <InputField
                label="Phone Number"
                name="phone"
                type="tel"
                value={profile.phone}
                onChange={handleChange}
            />

            <InputField
                label="City"
                name="city"
                value={profile.city}
                onChange={handleChange}
            />

            {/* <button
                type="submit"
                className="w-full bg-indigo-600
                           text-white p-3 rounded-lg"
            >
                Save Profile
            </button> */}

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white
               p-3 rounded-lg disabled:opacity-50"
            >
                {loading ? "Saving..." : "Save Profile"}
            </button>
            <button
                type="button"
                onClick={handleDelete}
                className="w-full mt-2 border border-red-500
               text-red-500 p-2 rounded-lg"
            >
                Delete Profile
            </button>

            <p className="mt-3 text-center">
                {message}
            </p>

        </form>
    );
}

export default ProfileForm;