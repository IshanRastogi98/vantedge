
import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  limit,
  deleteDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { devLog, devError, serializeData } from "@/utils/helpers";

const TAG = "[ChatService]";

export async function createChat(userId, mode, title = "New Chat") {
  devLog(TAG, "createChat", { userId, mode, title });
  try {
    const chatRef = await addDoc(collection(db, "chats"), {
      userId,
      mode,
      title,
      createdAt: serverTimestamp(),
    });
    devLog(TAG, "Chat created:", chatRef.id);
    return serializeData({ id: chatRef.id });
  } catch (error) {
    devError(TAG, "createChat error:", error);
    throw new Error("Failed to create chat.");
  }
}

export async function getChatsByUser(userId) {
  devLog(TAG, "getChatsByUser", { userId });
  try {
    const q = query(
      collection(db, "chats"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    const chats = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      createdAt: d.data().createdAt?.toDate?.()?.toISOString() || null,
    }));
    devLog(TAG, `Found ${chats.length} chats`);
    return serializeData(chats);
  } catch (error) {
    devError(TAG, "getChatsByUser error:", error);
    throw new Error("Failed to fetch chats.");
  }
}

export async function addMessage(chatId, role, text) {
  devLog(TAG, "addMessage", { chatId, role, textLength: text?.length });
  try {
    const msgRef = await addDoc(
      collection(db, "chats", chatId, "messages"),
      {
        role,
        text,
        timestamp: serverTimestamp(),
      }
    );
    devLog(TAG, "Message added:", msgRef.id);
    return serializeData({ id: msgRef.id });
  } catch (error) {
    devError(TAG, "addMessage error:", error);
    throw new Error("Failed to send message.");
  }
}

export async function getMessages(chatId) {
  devLog(TAG, "getMessages", { chatId });
  try {
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("timestamp", "asc")
    );
    const snapshot = await getDocs(q);
    const messages = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      timestamp: d.data().timestamp?.toDate?.()?.toISOString() || null,
    }));
    devLog(TAG, `Found ${messages.length} messages`);
    return serializeData(messages);
  } catch (error) {
    devError(TAG, "getMessages error:", error);
    throw new Error("Failed to fetch messages.");
  }
}

export async function getChatById(chatId) {
  devLog(TAG, "getChatById", { chatId });
  try {
    const chatSnap = await getDoc(doc(db, "chats", chatId));
    if (!chatSnap.exists()) return null;
    return serializeData({
      id: chatSnap.id,
      ...chatSnap.data(),
      createdAt: chatSnap.data().createdAt?.toDate?.()?.toISOString() || null,
    });
  } catch (error) {
    devError(TAG, "getChatById error:", error);
    throw new Error("Failed to fetch chat.");
  }
}

export async function deleteChat(chatId) {
  devLog(TAG, "deleteChat", { chatId });
  try {
    const messagesSnap = await getDocs(collection(db, "chats", chatId, "messages"));
    const deleteMsgs = messagesSnap.docs.map(d => deleteDoc(d.ref));
    await Promise.all(deleteMsgs);

    await deleteDoc(doc(db, "chats", chatId));
    devLog(TAG, "Chat deleted:", chatId);
    return serializeData({ success: true });
  } catch (error) {
    devError(TAG, "deleteChat error:", error);
    throw new Error("Failed to delete chat.");
  }
}
