import { generateObject } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { TestWriterSchema, TestWriterResponse } from "@/lib/schema";
import { AGENT_PROMPTS } from "@/lib/prompts";

const googleProvider = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export class TestWriterWorker {
    async run(code: string, modelId?: string, agentStatus: string = 'senior', skillRules: string = ''): Promise<TestWriterResponse> {
        const selectedModel = modelId || 'gemini-1.5-flash';

        let statusInstruction = "";
        if (agentStatus === 'junior') {
            statusInstruction = "\n\nAGENT STATUS: JUNIOR TESTER. Focus on basic test cases, simple assertions, and easy-to-follow test structure.";
        } else if (agentStatus === 'principal') {
            statusInstruction = "\n\nAGENT STATUS: PRINCIPAL TEST ENGINEER. Focus on edge cases, performance testing, complex integration scenarios, and high-level testing architecture.";
        } else {
            statusInstruction = "\n\nAGENT STATUS: SENIOR TEST ENGINEER. Focus on comprehensive coverage, boundary conditions, and clean, maintainable test code.";
        }

        console.log(`      [Worker] Calling AI Model: ${selectedModel}...`);
        const startTime = Date.now();

        const { object } = await generateObject({
            model: googleProvider(selectedModel),
            schema: TestWriterSchema,
            system: AGENT_PROMPTS.TEST_WRITER.system + statusInstruction + skillRules,
            prompt: AGENT_PROMPTS.TEST_WRITER.template(code),
        });

        const duration = ((Date.now() - startTime) / 1000).toFixed(1);
        console.log(`      [Worker] AI Response received in ${duration}s`);

        return object;
    }
}