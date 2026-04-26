import { TestWriterWorker } from "./workers/code";
import { DevCycleWorker } from "./workers/dev";
import { SecurityWorker } from "./workers/security";
import { SkillManager } from "./SkillManager";
import { AGENT_PROMPTS } from "@/lib/prompts";
import fs from "fs";
import path from "path";

export class AgentManager {
    private testWorker = new TestWriterWorker();
    private devWorker = new DevCycleWorker();
    private securityWorker = new SecurityWorker();
    private skillManager = new SkillManager();

    async processRequest(userCode: string, originalFilePath?: string, mode: "test" | "dev" | "security" = "test", requirement?: string, modelId?: string, agentStatus: string = 'senior', skillId?: string) {
        console.log(`[1/4] 🚀 Manager: Starting process [Mode: ${mode}] [Model: ${modelId || 'default'}]`);

        let contextCode = "";
        let skillRules = "";

        if (skillId) {
            console.log(`[2/4] 🛠️ Loading skills (${skillId})...`);
            skillRules = await this.skillManager.getSkillContent(skillId);
            if (skillRules) {
                skillRules = `\n\nADDITIONAL SKILL RULES (${skillId}):\n${skillRules}`;
            }
        }

        // 1. Scan for local imports to provide context
        if (originalFilePath) {
            console.log(`[2/4] 🔍 Scanning project context for: ${path.basename(originalFilePath)}...`);
            const projectRoot = await this.findProjectRoot(originalFilePath);
            console.log(`   - Project Root identified: ${projectRoot}`);

            const importRegex = /from\s+['"](@\/|.\/|..\/)([^'"]+)['"]/g;
            let match;

            while ((match = importRegex.exec(userCode)) !== null) {
                const prefix = match[1];
                const importPath = match[2];
                let resolvedPath = "";

                if (prefix === "@/") {
                    resolvedPath = path.resolve(projectRoot, "src", `${importPath}.ts`);
                    if (!fs.existsSync(resolvedPath)) resolvedPath = path.resolve(projectRoot, "src", `${importPath}.tsx`);
                } else {
                    resolvedPath = path.resolve(path.dirname(originalFilePath), prefix + importPath + ".ts");
                    if (!fs.existsSync(resolvedPath)) resolvedPath = path.resolve(path.dirname(originalFilePath), prefix + importPath + ".tsx");
                }

                try {
                    const stats = await fs.promises.stat(resolvedPath);
                    if (stats.isFile()) {
                        console.log(`   - Adding context from: ${importPath}`);
                        const content = await fs.promises.readFile(resolvedPath, "utf8");
                        contextCode += `\n// --- Related Context from ${importPath} ---\n${content}\n`;
                    }
                } catch (e) {
                    // Path doesn't exist, ignore
                }
            }
        }

        const finalCode = contextCode
            ? `// RELATED CONTEXT (Interfaces/Types):\n${contextCode}\n\n// MAIN CODE TO PROCESS:\n${userCode}`
            : userCode;

        let result: any;

        console.log(`[3/4] 🧠 Executing Agent Workers (Waiting for AI response)...`);
        if (mode === "dev") {
            result = await this.devWorker.run(finalCode, requirement, modelId, agentStatus, skillRules);
        } else if (mode === "security") {
            result = await this.securityWorker.run(finalCode, modelId, agentStatus, skillRules);
        } else {
            const testResults = await this.testWorker.run(finalCode, modelId, agentStatus, skillRules);
            result = {
                testCode: testResults.testCode,
                explanation: testResults.explanation,
                framework: testResults.testFramework,
            };
        }

        console.log(`[4/4] ✅ Analysis complete. Saving history...`);

        const report = {
            status: "COMPLETED",
            mode,
            modelId: modelId || "gemini-2.0-flash",
            agentStatus,
            skillId,
            ...result,
            timestamp: new Date().toISOString()
        };

        this.saveHistory(report, userCode, originalFilePath, requirement);
        return report;
    }

    private async saveHistory(report: any, originalCode: string, filePath?: string, requirement?: string) {
        try {
            const historyPath = path.resolve(process.cwd(), "history.json");
            let history = [];

            try {
                const data = await fs.promises.readFile(historyPath, "utf8");
                history = JSON.parse(data);
            } catch (e) {
                // File doesn't exist or is invalid
            }

            history.unshift({ ...report, originalCode, filePath, requirement });
            await fs.promises.writeFile(historyPath, JSON.stringify(history.slice(0, 50), null, 2));
        } catch (err) {
            console.error("Failed to save history:", err);
        }
    }

    private async findProjectRoot(startPath: string): Promise<string> {
        let current = path.isAbsolute(startPath) ? startPath : path.resolve(process.cwd(), startPath);

        // Safety limit to avoid infinite loops in weird file systems
        let iterations = 0;
        const MAX_ITERATIONS = 20;

        while (iterations < MAX_ITERATIONS) {
            const packageJsonPath = path.join(current, "package.json");
            try {
                const stats = await fs.promises.stat(packageJsonPath);
                if (stats.isFile()) return current;
            } catch (e) {
                // Not found, continue
            }

            const parent = path.dirname(current);
            if (parent === current) break; // Reached the root of the drive
            current = parent;
            iterations++;
        }

        return path.isAbsolute(startPath) ? path.dirname(startPath) : process.cwd();
    }
}