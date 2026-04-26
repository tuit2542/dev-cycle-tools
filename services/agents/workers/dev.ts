import { generateObject } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { DevCycleSchema, DevCycleResponse } from "@/lib/schema";
import { AGENT_PROMPTS } from "@/lib/prompts";

const googleProvider = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export class DevCycleWorker {
    async run(code: string, requirement?: string, modelId?: string, agentStatus: string = 'senior', skillRules: string = ''): Promise<DevCycleResponse> {
        const selectedModel = modelId || 'gemini-1.5-flash';
        
        let statusInstruction = "";
        if (agentStatus === 'junior') {
            statusInstruction = "\n\nAGENT STATUS: JUNIOR DEVELOPER. Focus on simplicity, readability, and basic functionality. Avoid over-engineering.";
        } else if (agentStatus === 'principal') {
            statusInstruction = "\n\nAGENT STATUS: PRINCIPAL ARCHITECT. Focus on scalability, design patterns, high performance, and enterprise-grade architecture. Suggest structural improvements.";
        } else {
            statusInstruction = "\n\nAGENT STATUS: SENIOR DEVELOPER. Focus on industry standards, clean code, and robust production-ready implementation.";
        }

        console.log(`      [Worker] Calling AI Model: ${selectedModel}...`);
        const startTime = Date.now();
        
        const { object } = await generateObject({
            model: googleProvider(selectedModel),
            schema: DevCycleSchema,
            system: AGENT_PROMPTS.DEV_CYCLE.system + statusInstruction + skillRules,
            prompt: AGENT_PROMPTS.DEV_CYCLE.template(code, requirement || ""),
        });

        const duration = ((Date.now() - startTime) / 1000).toFixed(1);
        console.log(`      [Worker] AI Response received in ${duration}s`);

        return object;
    }
}
