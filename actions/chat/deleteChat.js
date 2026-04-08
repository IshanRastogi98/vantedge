import { deleteChat as deleteChatService } from "@/services/chatService";
import { createResponse, devError } from "@/utils/helpers";

const TAG = "[DeleteChatAction]";

export async function deleteChatAction(chatId) {
  try {
    if (!chatId) {
      return createResponse(false, null, "Chat ID is required.");
    }
    await deleteChatService(chatId);
    return createResponse(true, { deleted: true });
  } catch (error) {
    devError(TAG, "Error in deleteChatAction:", error);
    return createResponse(false, null, error.message || "Failed to delete chat.");
  }
}
