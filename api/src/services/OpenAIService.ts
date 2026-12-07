import OpenAI from "openai";

class OpenAIService {
    private client: OpenAI | null = null;

    constructor() {
        if (process.env.OPENAI_API_KEY) {
            this.client = new OpenAI({
                apiKey: process.env.OPENAI_API_KEY,
            });
            console.log('OpenAI service initialized');
        } else {
            console.warn('OPENAI_API_KEY not found. Translation features will be disabled.');
        }
    }

    async translateText(text: string, target: string): Promise<string> {
        if (!this.client) {
            console.warn('OpenAI client not initialized. Returning original text.');
            return text;
        }

        if (!text || !target) {
            throw new Error("Text and target language are required.");
        }

        try {
            const prompt = `
            Translate the following text into ${target}.
            Return only translation.
            Text: "${text}"
            `;

            const response = await this.client.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [{ role: "user", content: prompt }]
            });

            const content = response.choices[0].message.content;
            return content ? content.trim() : "";
        } catch (error: any) {
            console.error("OpenAI Translation Error:", error);
            throw new Error(error.message || "Translation failed");
        }
    }
}

export const openAIService = new OpenAIService();
