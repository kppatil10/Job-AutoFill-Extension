const delay = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

export const retryRequest = async (
    request,
    maxRetries = 3
) => {

    for (let attempt = 0; attempt <= maxRetries; attempt++) {

        try {

            return await request();

        } catch (error) {

            const status = Number(error.status);

            const retryableErrors = [500, 502, 503, 504];

            const shouldRetry =
                retryableErrors.includes(status) &&
                attempt < maxRetries;

            if (!shouldRetry) {
                throw error;
            }

            const waitTime = 1000 * Math.pow(2, attempt);

            console.log(
                `Gemini error ${status}. Retrying in ${waitTime}ms`
            );

            await delay(waitTime);

        }
    }
};