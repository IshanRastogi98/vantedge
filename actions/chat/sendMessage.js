
import { createChat, addMessage, getMessages } from "@/services/chatService";
import { generateChatResponseStr } from "@/actions/ai/generateAiResponseAction";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[sendMessage]";

export async function sendMessage(data) {
  devLog(TAG, "Input:", data);

  try {
    const { chatId, userId, text, mode } = data;

    if (!userId || !text) {
      return createResponse(false, null, "User ID and message text are required.");
    }

    let activeChatId = chatId;

    if (!activeChatId) {
      const chat = await createChat(userId, mode || "study", text.slice(0, 50));
      activeChatId = chat.id;
    }

    await addMessage(activeChatId, "user", text);

    const messages = await getMessages(activeChatId);

    const aiResponse = await generateChatResponseStr(messages, mode || "study");

    await addMessage(activeChatId, "assistant", aiResponse);

    const result = createResponse(true, {
      chatId: activeChatId,
      aiMessage: aiResponse,
    });

    devLog(TAG, "Output:", { chatId: activeChatId, responseLength: aiResponse.length });
    return result;
  } catch (error) {
    devError(TAG, "Error:", error);
    return createResponse(false, null, error.message || "Failed to send message.");
  }
}
