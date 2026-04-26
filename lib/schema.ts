// src/lib/schema.ts
import { z } from "zod";

export const CodeReviewSchema = z.object({
    score: z.number().min(0).max(100),
    improvements: z.array(z.string()),
    criticalIssues: z.array(z.string()),
});

export const TestWriterSchema = z.object({
    testCode: z.string(),
    explanation: z.string(),
    testFramework: z.string(),
});

export const DevCycleSchema = z.object({
    strategyPlan: z.string(),
    suggestedCode: z.string(),
    impactAnalysis: z.string(),
});

export const SecuritySchema = z.object({
    vulnerabilities: z.array(z.object({
        severity: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
        issue: z.string(),
        fix: z.string(),
        location: z.string().optional(),
    })),
    summary: z.string(),
});

export type CodeReviewResponse = z.infer<typeof CodeReviewSchema>;
export type TestWriterResponse = z.infer<typeof TestWriterSchema>;
export type DevCycleResponse = z.infer<typeof DevCycleSchema>;
export type SecurityResponse = z.infer<typeof SecuritySchema>;