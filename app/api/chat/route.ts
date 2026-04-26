import { generateText } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { NextResponse } from "next/server";

const googleProvider = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export async function POST(req: Request) {
    try {
        if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
            return NextResponse.json({ error: "GOOGLE_GENERATIVE_AI_API_KEY is not configured in environment variables." }, { status: 500 });
        }

        const { messages, modelId } = await req.json();
        console.log(`Chat API: Processing request with model ${modelId || "default"}`);
        
        const selectedModel = modelId || "gemini-2.0-flash";
        
        // Extract system instruction and filter messages
        const systemMessage = messages.find((m: any) => m.role === "system");
        const chatMessages = messages.filter((m: any) => m.role !== "system");

        const { text } = await generateText({
            model: googleProvider(selectedModel),
            system: systemMessage?.content || "You are a helpful AI assistant.",
            messages: chatMessages,
        });

        return NextResponse.json({ content: text });
    } catch (error: any) {
        console.error("Chat API Error Details:", error);
        return NextResponse.json({ 
            error: error.message || "An unexpected error occurred during AI generation.",
            details: error.stack
        }, { status: 500 });
    }
}
