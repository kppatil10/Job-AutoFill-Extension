export const buildLines = (items, tolerance = 3) => {

    const sortedItems = [...items].sort(
        (a, b) => a.y - b.y || a.x - b.x
    );

    const lines = [];

    for (const item of sortedItems) {

        const lastLine = lines[lines.length - 1];

        if (
            lastLine &&
            Math.abs(lastLine.y - item.y) <= tolerance
        ) {

            lastLine.items.push(item);

        } else {

            lines.push({
                y: item.y,
                items: [item]
            });

        }
    }

    return lines.map(line => ({

        ...line,

        items: line.items.sort(
            (a, b) => a.x - b.x
        )

    }));
};


export const lineToText = (line) => {

    return line.items
        .map(item => item.text)
        .join(" ");
};