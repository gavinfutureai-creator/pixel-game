// Helper to sanitize URL
const getSanitizedUrl = () => {
    let url = import.meta.env.VITE_GOOGLE_APP_SCRIPT_URL;
    if (!url) return null;
    url = url.trim();
    // Remove wrapping quotes if present (sometimes Vite env parsing leaves them if not careful, though usually handles it)
    if ((url.startsWith('"') && url.endsWith('"')) || (url.startsWith("'") && url.endsWith("'"))) {
        url = url.slice(1, -1);
    }
    return url;
};

const GAS_URL = getSanitizedUrl();

const mockQuestions = [
    { id: 1, question: "Who was the first plumber?", options: { A: "Mario", B: "Luigi", C: "Wario", D: "Waluigi" }, answer: "A" },
    { id: 2, question: "What is the speed of light?", options: { A: "300km/s", B: "300,000km/s", C: "Infinite", D: "Fast" }, answer: "B" },
    { id: 3, question: "Best coding AI?", options: { A: "Antigravity", B: "Gravity", C: "Space", D: "Time" }, answer: "A" },
];

export const fetchQuestions = async (userId) => {
    if (!GAS_URL) {
        console.warn("GAS_URL not set, using mock data");
        return new Promise((resolve) => setTimeout(() => resolve(mockQuestions), 1000));
    }

    try {
        console.log("Fetching questions from:", GAS_URL);
        // Ensure we handle potential URL parameters correctly
        const separator = GAS_URL.includes('?') ? '&' : '?';
        const finalUrl = `${GAS_URL}${separator}action=getQuestions&userId=${encodeURIComponent(userId)}`;

        // Default fetch mode is 'cors'. GAS redirection usually works fine with this.
        // We removed headers to let browser default to simple request where possible.
        const response = await fetch(finalUrl, {
            method: 'GET'
        });

        // Check if the content type is JSON
        const contentType = response.headers.get("content-type");
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status} `);
        }

        const text = await response.text();
        try {
            const data = JSON.parse(text);

            if (data.result === 'error') {
                throw new Error(`GAS Error: ${data.message} `);
            }
            return data; // Expected array of questions
        } catch (e) {
            console.error("JSON Parse Error. Received:", text);
            throw new Error(`Invalid JSON response: ${text.substring(0, 100)}...`);
        }

    } catch (error) {
        console.error("Failed to fetch questions:", error);
        // CRITICAL: Re-throw error so UI knows it failed, instead of silently showing mock data
        // OR: return mock data ONLY if specifically offline?
        // User wants to debug connection, so let's throw.
        throw error;
    }
};

export const submitResult = async (resultData) => {
    if (!GAS_URL) {
        console.warn("GAS_URL not set, mocking submission:", resultData);
        return new Promise((resolve) => setTimeout(() => resolve({ success: true }), 1000));
    }

    try {
        // Using default Content-Type (text/plain) to avoid CORS preflight (OPTIONS)
        const response = await fetch(GAS_URL, {
            method: "POST",
            body: JSON.stringify({ action: "submitResult", ...resultData }),
        });

        // GAS redirects to result (302), fetch handles it transparently usually.
        // However, the response might be opaque if mode is no-cors, but we want cors.
        // If we use standard POST, it should be fine as long as server handles it.
        // Note: ensure GAS side returns JSON.

        return await response.json();
    } catch (error) {
        console.error("Failed to submit result:", error);
        return { success: false };
    }
};
