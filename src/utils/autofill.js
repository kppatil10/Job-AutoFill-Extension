export const autofillPage = async (fields) => {

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    if (!tab?.id) {
        throw new Error("No active tab found");
    }

    const matchedFields = fields.filter(
        field => field.status === "matched"
    );

    if (matchedFields.length === 0) {
        return {
            filled: 0,
            skipped: 0,
            failed: 0
        };
    }

    const results = await chrome.scripting.executeScript({

        target: {
            tabId: tab.id
        },

        args: [matchedFields],

        func: (fieldsToFill) => {

            let filled = 0;
            let skipped = 0;
            let failed = 0;

            const elements = document.querySelectorAll(
                "input, textarea, select"
            );

            for (const field of fieldsToFill) {

                const element = elements[field.index];

                if (!element || !element.isConnected) {
                    failed++;
                    continue;
                }

                // Verify the original field metadata

                const currentLabel = Array.from(
                    element.labels || []
                ).map(label =>
                    label.textContent.trim()
                ).join(" ");

                if (
                    element.id !== field.id ||
                    element.name !== field.name ||
                    element.type !== field.type ||
                    element.tagName.toLowerCase() !== field.tag ||
                    currentLabel !== field.label ||
                    (element.placeholder || "") !== field.placeholder ||
                    (element.getAttribute("aria-label") || "") !== field.ariaLabel ||
                    (element.getAttribute("autocomplete") || "") !== field.autocomplete
                ) {
                    failed++;
                    continue;
                }

                // Preserve existing values

                if (
                    element.disabled ||
                    element.readOnly ||
                    element.value !== "" ||
                    element.getClientRects().length === 0 ||
                    getComputedStyle(element).visibility !== "visible"
                ) {
                    skipped++;
                    continue;
                }

                try {

                    const value = String(
                        field.suggestedValue ?? ""
                    );

                    if (!value.trim()) {
                        skipped++;
                        continue;
                    }

                    let expectedValue = value;

                    // Handle dropdowns

                    if (element instanceof HTMLSelectElement) {

                        if (element.multiple) {
                            skipped++;
                            continue;
                        }

                        const option = Array.from(
                            element.options
                        ).find(option =>

                            !option.disabled &&
                            !option.closest("optgroup[disabled]") &&

                            (
                                option.value.trim().toLowerCase() ===
                                value.trim().toLowerCase()

                                ||

                                option.textContent.trim().toLowerCase() ===
                                value.trim().toLowerCase()
                            )

                        );

                        if (!option || !option.value) {
                            failed++;
                            continue;
                        }

                        expectedValue = option.value;

                        element.value = expectedValue;

                    } else if (
                        element instanceof HTMLInputElement ||
                        element instanceof HTMLTextAreaElement
                    ) {

                        const allowedTypes = [
                            "text",
                            "email",
                            "tel",
                            "url",
                            "number",
                            "search"
                        ];

                        if (
                            element instanceof HTMLInputElement &&
                            !allowedTypes.includes(element.type)
                        ) {
                            skipped++;
                            continue;
                        }

                        const prototype =
                            element instanceof HTMLTextAreaElement
                                ? HTMLTextAreaElement.prototype
                                : HTMLInputElement.prototype;

                        const nativeSetter =
                            Object.getOwnPropertyDescriptor(
                                prototype,
                                "value"
                            )?.set;

                        if (nativeSetter) {

                            nativeSetter.call(element, value);

                        } else {

                            element.value = value;

                        }

                    } else {

                        skipped++;
                        continue;

                    }

                    // Notify the website

                    element.dispatchEvent(
                        new Event("input", {
                            bubbles: true
                        })
                    );

                    element.dispatchEvent(
                        new Event("change", {
                            bubbles: true
                        })
                    );

                    if (element.value === expectedValue) {
                        filled++;
                    } else {
                        failed++;
                    }

                } catch (error) {

                    console.error("Autofill failed:", error);

                    failed++;

                }

            }

            return {
                filled,
                skipped,
                failed
            };

        }

    });

    return results[0]?.result || {
        filled: 0,
        skipped: 0,
        failed: matchedFields.length
    };
};