export const normalizeTextItems = (items, viewport) => {

    return items
        .filter(item =>
            typeof item.str === "string" &&
            item.str.trim() &&
            item.transform
        )
        .map(item => {

            const [x, y] = viewport.convertToViewportPoint(
                item.transform[4],
                item.transform[5]
            );

            return {
                text: item.str.trim(),
                x,
                y,
                width: Math.abs(item.width || 0),
                height: Math.abs(item.height || 0),
                hasEOL: item.hasEOL
            };

        });
};