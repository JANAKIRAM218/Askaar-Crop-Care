export async function translateText(text: string, lang: string): Promise<string> {
    try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
        const res = await fetch(`${apiUrl}/public/translate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, target: lang })
        });

        if (!res.ok) {
            throw new Error(`Translation failed: ${res.statusText}`);
        }

        const data = await res.json();
        return data.translated;
    } catch (error) {
        console.error("Translation error:", error);
        return text; // Fallback to original text
    }
}

export async function changeLanguage(lang: string) {
    const elements = document.querySelectorAll("[data-text]");

    for (let el of Array.from(elements)) {
        const originalText = el.getAttribute("data-text");
        if (originalText) {
            // Show loading state optionally? 
            // el.textContent = "Translating..."; 
            const translated = await translateText(originalText, lang);
            if (translated) {
                (el as HTMLElement).innerText = translated;
            }
        }
    }
}
