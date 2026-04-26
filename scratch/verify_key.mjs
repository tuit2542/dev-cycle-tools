import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";
import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
import dotenv from "dotenv";
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const key = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

const google = createGoogleGenerativeAI({
    apiKey: key,
});

async function verify() {
    console.log("🔍 Fetching available models...");
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
        const data = await response.json();
        console.log("📦 Available Models:");
        if (data.models) {
            data.models.forEach(m => console.log(`- ${m.name}`));
        } else {
            console.log("❌ No models found or error:", data);
        }
    } catch (error) {
        console.log("❌ Fetch Error:", error.message);
    }
}

verify();
