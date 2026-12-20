export const saveProfile = async (profile) => {

    await chrome.storage.local.set({
        profile: profile
    });

};


export const getProfile = async () => {

    const result =
        await chrome.storage.local.get("profile");

    return result.profile;

};


export const deleteProfile = async () => {

    await chrome.storage.local.remove("profile");

};