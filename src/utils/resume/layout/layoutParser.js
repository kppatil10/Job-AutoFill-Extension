import { normalizeTextItems } from "./textNormalizer";

import {
    buildLines,
    lineToText
} from "./lineBuilder";

import {
    detectColumnSplit,
    analyzeLine
} from "./columnDetector";


export const parsePageLayout = (items, viewport) => {

    const normalizedItems = normalizeTextItems(
        items,
        viewport
    );

    const lines = buildLines(normalizedItems);

    const splitX = detectColumnSplit(
        lines,
        viewport.width
    );

    // Single-column layout
    if (splitX === null) {

        return lines
            .map(lineToText)
            .join("\n");
    }

    const analyzedLines = lines.map(
        line => analyzeLine(line, splitX)
    );

    const supportingIndexes = [];

    analyzedLines.forEach((result, index) => {

        if (result.supporting) {

            supportingIndexes.push(index);
        }
    });

    if (!supportingIndexes.length) {

        return lines
            .map(lineToText)
            .join("\n");
    }

    let bodyStart = supportingIndexes[0];

    let bodyEnd =
        supportingIndexes[supportingIndexes.length - 1];

    // Extend body until the next full-width line
    while (
        bodyEnd + 1 < lines.length &&
        !analyzedLines[bodyEnd + 1].crossing
    ) {

        bodyEnd++;
    }

    // Preserve headings belonging to full-width footer
    if (bodyEnd + 1 < lines.length) {

        const footerHeadings =
            /^(certifications?|achievements?|declaration|references?|awards?|interests?|hobbies)$/i;

        while (
            bodyEnd >= bodyStart &&
            footerHeadings.test(
                lineToText(lines[bodyEnd]).trim()
            )
        ) {

            bodyEnd--;
        }
    }

    const headerLines = lines.slice(
        0,
        bodyStart
    );

    const bodyLines = lines.slice(
        bodyStart,
        bodyEnd + 1
    );

    const footerLines = lines.slice(
        bodyEnd + 1
    );

    const sections = [];

    const headerText = headerLines
        .map(lineToText)
        .join("\n");

    if (headerText) {

        sections.push(headerText);
    }

    let leftColumn = [];
    let rightColumn = [];

    const flushColumns = () => {

        if (leftColumn.length) {

            sections.push(leftColumn.join("\n"));
        }

        if (rightColumn.length) {

            sections.push(rightColumn.join("\n"));
        }

        leftColumn = [];
        rightColumn = [];
    };

    for (const line of bodyLines) {

        const result = analyzeLine(line, splitX);

        if (result.crossing) {

            flushColumns();

            sections.push(lineToText(line));

            continue;
        }

        if (result.leftText) {

            leftColumn.push(result.leftText);
        }

        if (result.rightText) {

            rightColumn.push(result.rightText);
        }
    }

    flushColumns();

    const footerText = footerLines
        .map(lineToText)
        .join("\n");

    if (footerText) {

        sections.push(footerText);
    }

    return sections.join("\n\n");
};