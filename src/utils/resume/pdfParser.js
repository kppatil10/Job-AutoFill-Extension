import * as pdfjsLib from "pdfjs-dist";

import pdfWorker from
    "pdfjs-dist/build/pdf.worker.min.mjs?url";

import { parsePageLayout } from
    "./layout/layoutParser";

import { extractPDFLinks } from
    "./extraction/linkExtractor";


pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;


export const extractPDFText = async (file) => {

    const arrayBuffer = await file.arrayBuffer();

    const loadingTask = pdfjsLib.getDocument({

        data: arrayBuffer,

        isEvalSupported: false

    });

    try {

        const pdf = await loadingTask.promise;

        let fullText = "";

        const allLinks = new Set();

        for (let i = 1; i <= pdf.numPages; i++) {

            const page = await pdf.getPage(i);

            const viewport = page.getViewport({
                scale: 1
            });

            const textContent =
                await page.getTextContent();

            const pageText = parsePageLayout(
                textContent.items,
                viewport
            );

            fullText += pageText + "\n\n";


            // Extract embedded hyperlinks

            const pageLinks =
                await extractPDFLinks(page);

            pageLinks.forEach(link => {

                allLinks.add(link);

            });
        }

        if (!fullText.trim()) {

            throw new Error(
                "No text found. This PDF may require OCR."
            );
        }


        // Append extracted hyperlinks

        if (allLinks.size > 0) {

            fullText +=
                "\n\nHYPERLINKS\n" +
                [...allLinks].join("\n");
        }

        return fullText.trim();

    } finally {

        await loadingTask.destroy();

    }
};