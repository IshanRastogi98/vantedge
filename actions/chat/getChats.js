
import { getChatsByUser, getMessages } from "@/services/chatService";
import { createResponse, devLog, devError } from "@/utils/helpers";

const TAG = "[getChats]";

export async function getChats(userId) {
  devLog(TAG, "Input:", { userId });
  try {
    if (!userId) {
      return createResponse(false, null, "User ID is required.");
    }
    const chats = await getChatsByUser(userId);
    const result = createResponse(true, chats);
    devLog(TAG, "Output:", { chatCount: chats.length });
    return result;
  } catch (error) {
    devError(TAG, "Error:", error);
    return createResponse(false, null, error.message || "Failed to fetch chats.");
  }
}

export async function getChatMessages(chatId) {
  devLog(TAG, "getChatMessages Input:", { chatId });
  try {
    if (!chatId) {
      return createResponse(false, null, "Chat ID is required.");
    }
    const messages = await getMessages(chatId);
    const result = createResponse(true, messages);
    devLog(TAG, "Output:", { messageCount: messages.length });
    return result;
  } catch (error) {
    devError(TAG, "getChatMessages Error:", error);
    return createResponse(false, null, error.message || "Failed to fetch messages.");
  }
}
