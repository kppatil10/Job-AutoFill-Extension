const hasValue = (value) => {

    if (value === null || value === undefined) {
        return false;
    }

    if (typeof value === "string") {
        return value.trim().length > 0;
    }

    if (Array.isArray(value)) {
        return value.length > 0;
    }

    return true;

};

export const getBlockedFields = (metadata = {}) => {

    const blockedFields = new Set();


    const conflicts = metadata.conflicts ?? [];

    const warnings =
        metadata.verification?.warnings ?? [];


    const normalizeField = (field) => {

        return field

            .replace(/^personalInformation\./, "")

            .replace(/^socialLinks\./, "")

            .replace(/^education\[\d+\]\./, "")

            .replace(/^education\./, "");

    };


    for (const conflict of conflicts) {

        blockedFields.add(
            normalizeField(conflict.field)
        );

    }


    for (const warning of warnings) {

        if (warning.severity === "error") {

            blockedFields.add(
                normalizeField(warning.field)
            );

        }

    }


    return [...blockedFields];

};


export const fillCandidateProfile = (
    existingProfile,
    extractedProfile,
    blockedFields = []
) => {

    const updatedProfile = {
        ...existingProfile
    };

    const blocked = new Set(blockedFields);

    const filledFields = [];

    const skippedFields = [];


    for (const [field, value] of Object.entries(
        extractedProfile ?? {}
    )) {

        // Skip unsupported fields

        if (!Object.hasOwn(existingProfile, field)) {
            continue;
        }


        // Skip empty extracted values

        if (!hasValue(value)) {
            continue;
        }


        // Skip invalid or conflicting fields

        if (blocked.has(field)) {

            skippedFields.push(field);

            continue;

        }


        // Preserve existing profile information

        if (hasValue(existingProfile[field])) {

            skippedFields.push(field);

            continue;

        }


        // Populate empty fields

        updatedProfile[field] = value;

        filledFields.push(field);

    }


    return {

        profile: updatedProfile,

        filledFields,

        skippedFields

    };

};