const payload = {
    code: "export const add = (a: number, b: number) => a + b;",
    filePath: "c:/Users/rome2/antigravity-agents/scratch/cli_test_file.ts",
    mode: "test",
    modelId: "gemini-3-flash-preview"
};

async function test() {
    console.log("🚀 Testing CLI Backend (api/analyze)...");
    try {
        const response = await fetch("http://localhost:3000/api/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        console.log("✅ API Response Received:");
        console.log(JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("❌ Test Failed:", error);
    }
}

test();
