"use server";

import { generateChatResponse as serviceGenerateChatResponse } from "@/services/aiService";

export async function generateChatResponseStr(messages, mode) {
  return await serviceGenerateChatResponse(messages, mode);
}
