const SKILL_ALIASES = {

    "javascript": "JavaScript",
    "js": "JavaScript",

    "typescript": "TypeScript",
    "ts": "TypeScript",

    "react": "React",
    "reactjs": "React",
    "react.js": "React",

    "node": "Node.js",
    "nodejs": "Node.js",
    "node.js": "Node.js",

    "express": "Express.js",
    "expressjs": "Express.js",
    "express.js": "Express.js",

    "nextjs": "Next.js",
    "next.js": "Next.js",

    "mongodb": "MongoDB",
    "mongo db": "MongoDB",

    "mysql": "MySQL",
    "my sql": "MySQL",

    "postgres": "PostgreSQL",
    "postgresql": "PostgreSQL",

    "tailwind": "Tailwind CSS",
    "tailwindcss": "Tailwind CSS",
    "tailwind css": "Tailwind CSS",

    "rest api": "REST APIs",
    "rest apis": "REST APIs",
    "restful api": "REST APIs",
    "restful apis": "REST APIs",

    "html": "HTML",
    "html5": "HTML5",

    "css": "CSS",
    "css3": "CSS3",

    "github": "GitHub",

    "socketio": "Socket.IO",
    "socket.io": "Socket.IO",

    "dsa": "Data Structures and Algorithms",
    "data structures and algorithms":
        "Data Structures and Algorithms"

};


export const normalizeSkill = (skill) => {

    if (typeof skill !== "string") {
        return "";
    }

    const cleaned = skill.trim();

    const key = cleaned.toLowerCase();

    return Object.hasOwn(SKILL_ALIASES, key)
        ? SKILL_ALIASES[key]
        : cleaned;

};


export const normalizeSkills = (skills = []) => {

    const unique = new Map();

    for (const skill of skills) {

        const normalized = normalizeSkill(skill);

        if (!normalized) {
            continue;
        }

        const key = normalized.toLowerCase();

        if (!unique.has(key)) {

            unique.set(key, normalized);

        }

    }

    return Array.from(unique.values());

};