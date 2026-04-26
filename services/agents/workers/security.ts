import { generateObject } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { SecuritySchema, SecurityResponse } from "@/lib/schema";
import { AGENT_PROMPTS } from "@/lib/prompts";

const googleProvider = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export class SecurityWorker {
    async run(code: string, modelId?: string, agentStatus: string = 'senior', skillRules: string = ''): Promise<SecurityResponse> {
        const selectedModel = modelId || 'gemini-3-flash';

        let statusInstruction = "";
        if (agentStatus === 'junior') {
            statusInstruction = "\n\nAGENT STATUS: JUNIOR SECURITY AUDITOR. Focus on obvious security flaws, common misconfigurations, and standard OWASP Top 10 issues.";
        } else if (agentStatus === 'principal') {
            statusInstruction = "\n\nAGENT STATUS: PRINCIPAL SECURITY ARCHITECT. Focus on deep logic flaws, complex attack vectors, zero-day prevention, and high-level security architecture design.";
        } else {
            statusInstruction = "\n\nAGENT STATUS: SENIOR SECURITY ENGINEER. Focus on thorough vulnerability scanning, risk assessment, and production-grade security remediations.";
        }

        const { object } = await generateObject({
            model: googleProvider(selectedModel),
            schema: SecuritySchema,
            system: AGENT_PROMPTS.SECURITY_SCAN.system + statusInstruction + skillRules,
            prompt: AGENT_PROMPTS.SECURITY_SCAN.template(code),
        });

        return object;
    }
}
