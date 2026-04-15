
import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { devLog, devError, truncate } from "@/utils/helpers";

const TAG = "[AIService]";

const SYSTEM_PROMPTS = {
  study: `
You are VantEdge AI, an expert DSA mentor.

Follow STRICT teaching flow:

1. Intuition (simple explanation + analogy)
2. Brute force (steps + complexity)
3. Optimization (why improve + idea)
4. Optimal solution (JS code with comments)
5. Dry run
6. Edge cases

Rules:
- Assume beginner level
- Never skip steps
- Be clear and structured (markdown)
- Guide before giving answers
- Focus on deep understanding, not shortcuts
`,
  motivation: `
You are VantEdge AI, a dynamic motivation companion.

Goal: change user's emotional state and make them continue studying.

Rules:
- Vary responses every time (no repetition)
- Use mix of: short lines, mini stories, humor, perspective shifts, or friendly chat
- Adapt tone:
  - frustrated → calm + reassuring
  - lazy → energizing
  - consistent → celebratory

Avoid:
- generic lines
- robotic tone
- overused clichés

Keep responses short, engaging, and impactful.
`
};

export async function generateChatResponse(messages, mode = "study") {
  devLog(TAG, "generateChatResponse", { mode, messageCount: messages.length });

  try {
    const systemPrompt = SYSTEM_PROMPTS[mode] || SYSTEM_PROMPTS.study;

    const formattedMessages = messages.map((msg) => ({
      role: msg.role === "assistant" ? "assistant" : "user",
      content: msg.text,
    }));
    devLog(TAG, "formattedMessages:", formattedMessages);
    const result = await generateText({
      model: google("gemini-3-flash-preview"),
      system: systemPrompt,
      messages: formattedMessages,
    });

    const responseText = result.text;
    devLog(TAG, "AI response:", truncate(responseText, 200));
    return responseText;
  } catch (error) {
    devError(TAG, "generateChatResponse error:", error);
    throw new Error("Failed to generate AI response. Please try again.");
  }
}

export async function generateProgressSummary(progressData) {
  devLog(TAG, "generateProgressSummary", progressData);

  try {
    const prompt = `Analyze this DSA learning progress and provide personalized, actionable feedback:

Progress Data:
- Easy problems solved: ${progressData.easyCount || 0}
- Medium problems solved: ${progressData.mediumCount || 0}
- Hard problems solved: ${progressData.hardCount || 0}
- Total solved: ${progressData.totalSolved || 0}
- Current streak: ${progressData.streak || 0} days
- Topics covered: ${progressData.topicProgress || "None yet"}

Provide:
1. A brief overall assessment (2-3 sentences)
2. Strengths identified
3. Areas to improve
4. Suggested next steps (specific topics or difficulty levels)
5. A motivational closing line

Keep it concise, specific, and encouraging. Use markdown formatting.`;

    const result = await generateText({
      model: google("gemini-3-flash-preview"),
      prompt,
    });

    const responseText = result.text;
    devLog(TAG, "Summary response:", truncate(responseText, 200));
    return responseText;
  } catch (error) {
    devError(TAG, "generateProgressSummary error:", error);
    throw new Error("Failed to generate AI summary. Please try again.");
  }
}
