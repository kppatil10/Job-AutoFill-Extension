import { SKILL_KEYWORDS } from "./skillKeywords";


const escapeRegex = (value) => {

    return value.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
    );
};


export const extractSkills = (text) => {

    const skills = new Set();

    for (const [skill, aliases] of Object.entries(
        SKILL_KEYWORDS
    )) {

        const matched = aliases.some(alias => {

            const escaped = escapeRegex(alias);

            const pattern = new RegExp(

                `(?:^|[^a-zA-Z0-9_+#])${escaped}(?=$|[^a-zA-Z0-9_+#])`,

                "i"
            );

            return pattern.test(text);
        });

        if (matched) {

            skills.add(skill);
        }
    }

    return Array.from(skills);
};