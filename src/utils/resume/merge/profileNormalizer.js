export const normalizeRegexProfile = (profile = {}) => {

    profile = profile ?? {};

    return {

        personalInformation: {

            fullName: profile.fullName || "",
            firstName: profile.firstName || "",
            middleName: profile.middleName || "",
            lastName: profile.lastName || "",

            email: profile.email || "",
            phone: profile.phone || ""

        },

        socialLinks: {

            linkedin: profile.linkedin || "",
            github: profile.github || "",
            leetcode: profile.leetcode || "",
            portfolio: profile.portfolio || ""

        },

        education: {

            cgpa: profile.cgpa || "",

            percentage: profile.percentage || "",

            graduationYear: profile.graduationYear || ""

        },

        skills: Array.isArray(profile.skills)
            ? profile.skills
            : [],

        sections: profile.sections || {}

    };

};