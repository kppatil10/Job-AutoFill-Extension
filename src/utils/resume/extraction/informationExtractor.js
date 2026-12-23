import { cleanResumeText } from "./textCleaner";

import { extractContact } from "./contactExtractor";

import { extractName } from "./nameExtractor";

import { extractSections } from "./sectionExtractor";

import { extractEducation } from "./educationExtractor";

import { extractSkills } from "./skillExtractor";


export const extractResumeInformation = (rawText) => {

    const text = cleanResumeText(rawText);

    if (!text) {

        throw new Error("Resume text is empty");
    }

    const sections = extractSections(text);

    const name = extractName(
        sections.header || text
    );

    const contact = extractContact(text);

    const education = extractEducation(
        sections.education || ""
    );

    const skills = extractSkills(
        sections.skills || text
    );

    return {

        ...name,

        ...contact,

        ...education,

        skills,

        sections
    };
};