export const extractPDFLinks = async (page) => {

    const annotations = await page.getAnnotations();

    const links = annotations

        .filter(annotation =>

            annotation.subtype === "Link" &&
            typeof annotation.url === "string"

        )

        .map(annotation => annotation.url)

        .filter(url => /^https?:\/\//i.test(url));

    return [...new Set(links)];
};