export const highlightFields = async () => {

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    if (!tab?.id) {
        throw new Error("No active tab found");
    }

    const results = await chrome.scripting.executeScript({

        target: {
            tabId: tab.id
        },

        func: () => {

            const styleId = "applypilot-highlight-style";

            // Inject CSS only once

            if (!document.getElementById(styleId)) {

                const style = document.createElement("style");

                style.id = styleId;

                style.textContent = `

                    .applypilot-required {
                        outline: 2px solid #dc2626 !important;
                        outline-offset: 2px !important;
                    }

                    .applypilot-optional {
                        outline: 2px solid #f59e0b !important;
                        outline-offset: 2px !important;
                    }

                    .applypilot-filled {
                        outline: 2px solid #16a34a !important;
                        outline-offset: 2px !important;
                    }

                `;

                document.head.appendChild(style);

            }

            // Remove previous highlights

            document.querySelectorAll(
                ".applypilot-required, " +
                ".applypilot-optional, " +
                ".applypilot-filled"
            ).forEach(element => {

                element.classList.remove(
                    "applypilot-required",
                    "applypilot-optional",
                    "applypilot-filled"
                );

            });

            const elements = document.querySelectorAll(
                "input, textarea, select"
            );

            let total = 0;
            let completed = 0;
            let requiredEmpty = 0;
            let optionalEmpty = 0;

            const allowedTypes = [
                "text",
                "email",
                "tel",
                "url",
                "number",
                "search"
            ];

            for (const element of elements) {

                // Skip unsupported input types

                if (
                    element instanceof HTMLInputElement &&
                    !allowedTypes.includes(element.type)
                ) {
                    continue;
                }

                // Skip unsupported dropdowns

                if (
                    element instanceof HTMLSelectElement &&
                    element.multiple
                ) {
                    continue;
                }

                // Skip unavailable fields

                if (
                    element.disabled ||
                    element.readOnly ||
                    element.getClientRects().length === 0 ||
                    getComputedStyle(element).visibility !== "visible"
                ) {
                    continue;
                }

                total++;

                const hasValue =
                    String(element.value ?? "").trim() !== "";

                const isRequired =
                    element.required ||
                    element.getAttribute("aria-required") === "true";

                if (hasValue) {

                    element.classList.add(
                        "applypilot-filled"
                    );

                    completed++;

                } else if (isRequired) {

                    element.classList.add(
                        "applypilot-required"
                    );

                    requiredEmpty++;

                } else {

                    element.classList.add(
                        "applypilot-optional"
                    );

                    optionalEmpty++;

                }

            }

            const completionPercentage = total > 0

                ? Math.round((completed / total) * 100)

                : 0;

            return {
                total,
                completed,
                requiredEmpty,
                optionalEmpty,
                completionPercentage
            };

        }

    });

    if (!results[0]?.result) {
        throw new Error("Unable to highlight fields");
    }

    return results[0].result;

};

export const clearHighlights = async () => {

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    if (!tab?.id) {
        throw new Error("No active tab found");
    }

    await chrome.scripting.executeScript({

        target: {
            tabId: tab.id
        },

        func: () => {

            const elements = document.querySelectorAll(
                ".applypilot-required, " +
                ".applypilot-optional, " +
                ".applypilot-filled"
            );

            elements.forEach(element => {

                element.classList.remove(
                    "applypilot-required",
                    "applypilot-optional",
                    "applypilot-filled"
                );

            });

            const style = document.getElementById(
                "applypilot-highlight-style"
            );

            style?.remove();

        }

    });

};