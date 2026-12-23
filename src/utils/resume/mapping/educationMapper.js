export const getEducationPriority = (degree = "") => {

    const value = degree.toLowerCase().trim();

    if (/\b(phd|ph\.d|doctorate)\b/.test(value)) {
        return 5;
    }

    if (/\b(master|masters|mtech|m\.tech|mba|mca|msc)\b/.test(value)) {
        return 4;
    }

    if (/\b(bachelor|bachelors|btech|b\.tech|b\.e|be|bsc|bca)\b/.test(value)) {
        return 3;
    }

    if (/\bdiploma\b/.test(value)) {
        return 2;
    }

    if (/\b(hsc|12th|higher secondary)\b/.test(value)) {
        return 1;
    }

    return 0;

};


export const selectPrimaryEducation = (education = []) => {

    if (!Array.isArray(education) || education.length === 0) {
        return null;
    }

    return [...education].sort((a, b) => {

        const priorityDifference =
            getEducationPriority(b.degree) -
            getEducationPriority(a.degree);

        if (priorityDifference !== 0) {
            return priorityDifference;
        }

        return (
            (Number(b.graduationYear) || 0) -
            (Number(a.graduationYear) || 0)
        );

    })[0];

};