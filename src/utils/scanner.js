// export const scanPage = async () => {

//     const [tab] = await chrome.tabs.query({
//         active: true,
//         currentWindow: true
//     });

//     if (!tab?.id) {
//         throw new Error("No active tab found");
//     }

//     const results = await chrome.scripting.executeScript({
//         target: {
//             tabId: tab.id
//         },

//         func: () => {

//             const elements = document.querySelectorAll(
//                 "input, textarea, select"
//             );

//             return Array.from(elements)
//                 .filter(element => {

//                     const excludedTypes = [
//                         "hidden",
//                         "submit",
//                         "button",
//                         "reset",
//                         "password",
//                         "file",
//                         "image"
//                     ];

//                     return (
//                         !excludedTypes.includes(element.type) &&
//                         !element.disabled &&
//                         !element.readOnly &&
//                         element.getClientRects().length > 0 &&
//                         getComputedStyle(element).visibility === "visible"
//                     );
//                 })
//                 .map(element => ({

//                     tag: element.tagName.toLowerCase(),

//                     type: element.type,

//                     id: element.id,

//                     name: element.name,

//                     placeholder: element.placeholder || "",

//                     autocomplete:
//                         element.getAttribute("autocomplete") || "",

//                     ariaLabel:
//                         element.getAttribute("aria-label") || "",

//                     label: Array.from(element.labels || [])
//                         .map(label => label.textContent.trim())
//                         .join(" "),

//                     required: element.required,

//                     hasValue: Boolean(element.value)

//                 }));
//         }
//     });

//     return results[0]?.result || [];
// };

export const scanPage = async () => {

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

            const elements = document.querySelectorAll(
                "input, textarea, select"
            );

            return Array.from(elements)

                .map((element, index) => ({
                    element,
                    index
                }))

                .filter(({ element }) => {

                    const excludedTypes = [
                        "hidden",
                        "submit",
                        "button",
                        "reset",
                        "password",
                        "file",
                        "image",
                        "checkbox",
                        "radio",
                        "range",
                        "color"
                    ];

                    return (
                        !excludedTypes.includes(element.type) &&
                        !element.disabled &&
                        !element.readOnly &&
                        element.getClientRects().length > 0 &&
                        getComputedStyle(element).visibility === "visible"
                    );

                })

                .map(({ element, index }) => ({

                    index: index,

                    tag: element.tagName.toLowerCase(),

                    type: element.type,

                    id: element.id,

                    name: element.name,

                    placeholder: element.placeholder || "",

                    autocomplete:
                        element.getAttribute("autocomplete") || "",

                    ariaLabel:
                        element.getAttribute("aria-label") || "",

                    label: Array.from(element.labels || [])
                        .map(label => label.textContent.trim())
                        .join(" "),

                    required: element.required,

                    hasValue: Boolean(element.value)

                }));

        }

    });

    return results[0]?.result || [];
};