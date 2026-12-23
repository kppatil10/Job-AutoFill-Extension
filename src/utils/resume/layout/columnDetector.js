const MIN_GAP = 24;
const STEP = 5;

const isDateText = (text) => {

    const value = text.trim();

    return /^(?:(?:19|20)\d{2}|present|current|jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?|[\s.,/–—-])+$/i.test(value);
};


const getLineText = (items) => {

    return items
        .map(item => item.text)
        .join(" ")
        .trim();
};


export const analyzeLine = (line, splitX) => {

    const left = line.items.filter(
        item => item.x + item.width <= splitX
    );

    const right = line.items.filter(
        item => item.x >= splitX
    );

    const crossing = line.items.some(
        item =>
            item.x < splitX &&
            item.x + item.width > splitX
    );

    const leftText = getLineText(left);
    const rightText = getLineText(right);

    let gap = 0;

    if (left.length && right.length) {

        const leftEnd = Math.max(
            ...left.map(item => item.x + item.width)
        );

        const rightStart = Math.min(
            ...right.map(item => item.x)
        );

        gap = rightStart - leftEnd;
    }

    const supporting =
        !crossing &&
        left.length > 0 &&
        right.length > 0 &&
        gap >= MIN_GAP &&
        !isDateText(leftText) &&
        !isDateText(rightText);

    return {
        left,
        right,
        leftText,
        rightText,
        crossing,
        supporting,
        gap
    };
};


export const detectColumnSplit = (lines, pageWidth) => {

    const minX = pageWidth * 0.20;
    const maxX = pageWidth * 0.80;

    let bestSplit = null;
    let bestScore = 0;

    const requiredRows = Math.max(
        3,
        Math.ceil(lines.length * 0.15)
    );

    for (let x = minX; x <= maxX; x += STEP) {

        let supportingRows = 0;
        let crossingRows = 0;
        let leftCharacters = 0;
        let rightCharacters = 0;
        let totalGap = 0;

        for (const line of lines) {

            const result = analyzeLine(line, x);

            if (result.crossing) {
                crossingRows++;
            }

            if (result.supporting) {

                supportingRows++;

                leftCharacters += result.leftText.length;
                rightCharacters += result.rightText.length;

                totalGap += result.gap;
            }
        }

        const hasEnoughText =
            leftCharacters >= 30 &&
            rightCharacters >= 30;

        const averageGap = supportingRows
            ? totalGap / supportingRows
            : 0;

        const score =
            supportingRows * 3 -
            crossingRows +
            Math.min(averageGap / 24, 2);

        if (
            supportingRows >= requiredRows &&
            hasEnoughText &&
            score > bestScore
        ) {

            bestScore = score;
            bestSplit = x;
        }
    }

    return bestSplit;
};