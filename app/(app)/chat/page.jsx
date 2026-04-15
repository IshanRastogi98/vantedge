"use client";

import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useAuth } from "@/lib/auth-context";
import { sendMessage } from "@/actions/chat/sendMessage";
import { getChats, getChatMessages } from "@/actions/chat/getChats";
import { deleteChatAction } from "@/actions/chat/deleteChat";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  MessageSquare,
  Send,
  Plus,
  Loader2,
  BookOpen,
  Flame,
  Sparkles,
  AlertCircle,
  Trash2,
  Menu,
} from "lucide-react";
import { devLog } from "@/utils/helpers";

export default function ChatPage() {
  const { user } = useAuth();
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("study");
  const [loadingChats, setLoadingChats] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [pendingMode, setPendingMode] = useState(null);
  const [pendingDeleteChatId, setPendingDeleteChatId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (!user) return;
    loadChats();
  }, [user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function loadChats() {
    setLoadingChats(true);
    setError(null);
    const result = await getChats(user.uid);
    if (result.success) {
      setChats(result.data);
    } else {
      setError(result.error);
      toast.error(result.error);
    }
    setLoadingChats(false);
  }

  async function loadMessages(chatId) {
    setLoadingMessages(true);
    const result = await getChatMessages(chatId);
    if (result.success) {
      setMessages(result.data);
    } else {
      toast.error(result.error);
    }
    setLoadingMessages(false);
  }

  async function selectChat(chatId) {
    setActiveChatId(chatId);
    const chat = chats.find((c) => c.id === chatId);
    if (chat) setMode(chat.mode || "study");
    setMobileMenuOpen(false);
    await loadMessages(chatId);
  }

  function startNewChat() {
    setActiveChatId(null);
    setMessages([]);
    setInput("");
    setMobileMenuOpen(false);
  }

  async function handleSend() {
    if (!input.trim() || sending) return;

    const userMessage = input.trim();
    setInput("");
    setSending(true);

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage, id: "temp-user" },
    ]);

    const result = await sendMessage({
      chatId: activeChatId,
      userId: user.uid,
      text: userMessage,
      mode,
    });

    if (result.success) {
      const { chatId, aiMessage } = result.data;
      if (!activeChatId) {
        setActiveChatId(chatId);
        loadChats();
      }
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== "temp-user"),
        { role: "user", text: userMessage, id: `user-${Date.now()}` },
        { role: "assistant", text: aiMessage, id: `ai-${Date.now()}` },
      ]);
    } else {
      toast.error(result.error || "Failed to send message.");

      setMessages((prev) => prev.filter((m) => m.id !== "temp-user"));
    }

    setSending(false);
  }

  function handleKeyDown(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  }

  async function handleModeChange(newMode) {
    if (mode === newMode) return;

    if (activeChatId && messages.length > 0) {
      setPendingMode(newMode);
    } else {
      setMode(newMode);
    }
  }

  function handleConfirmModeChange() {
    if (pendingMode) {
      startNewChat();
      setMode(pendingMode);
      setPendingMode(null);
    }
  }

  function deleteChat(chatId, e) {
    if (e) e.stopPropagation();
    setPendingDeleteChatId(chatId);
  }

  async function handleConfirmDelete() {
    if (!pendingDeleteChatId) return;
    const chatId = pendingDeleteChatId;
    setPendingDeleteChatId(null);

    const result = await deleteChatAction(chatId);
    if (result.success) {
      toast.success("Chat deleted successfully.");
      setChats((prev) => prev.filter((c) => c.id !== chatId));
      if (activeChatId === chatId) {
        startNewChat();
      }
    } else {
      toast.error(result.error || "Failed to delete chat.");
    }
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)] md:h-screen relative overflow-hidden">

      {mobileMenuOpen && (
        <div
          className="absolute inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <div className={`
        absolute inset-y-0 left-0 z-50 overflow-y-auto bg-background w-72 border-r border-border/50 flex flex-col 
        transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        lg:relative lg:translate-x-0 lg:flex
      `}>
        <div className="p-4 border-b border-border/50">
          <Button
            onClick={startNewChat}
            className="w-full gradient-primary text-white rounded-xl hover:opacity-90 transition-opacity"
          >
            <Plus className="size-4 mr-2" />
            New Chat
          </Button>
        </div>

        <div className="flex-1 scrollbar-thin p-2 space-y-1">
          {loadingChats ? (
            <div className="space-y-2 p-2">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-12 rounded-xl" />
              ))}
            </div>
          ) : error ? (
            <div className="p-4 text-center">
              <AlertCircle className="size-6 text-destructive mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">{error}</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={loadChats}
                className="mt-2 text-primary"
              >
                Retry
              </Button>
            </div>
          ) : chats.length === 0 ? (
            <div className="p-6 text-center">
              <MessageSquare className="size-8 text-muted-foreground/50 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                No conversations yet.
              </p>
              <p className="text-xs text-muted-foreground/70 mt-1">
                Start a new chat to begin.
              </p>
            </div>
          ) : (
            chats.map((chat) => (
              <div key={chat.id} className="relative flex w-full items-center justify-between">
                <button
                  onClick={() => selectChat(chat.id)}
                  className={`w-full text-left px-3 py-2.5 max-w-56 rounded-xl text-sm transition-all ${activeChatId === chat.id
                    ? "gradient-primary-soft text-primary border border-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                >
                  <div className="flex items-center gap-2">
                    {chat.mode === "motivation" ? (
                      <Flame className="size-3.5 shrink-0" />
                    ) : (
                      <BookOpen className="size-3.5 shrink-0" />
                    )}
                    <span className="truncate">
                      {chat.title || "New Chat"}
                    </span>
                  </div>

                </button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => deleteChat(chat.id, e)}
                  className=" text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col h-full overflow-hidden">

        <div className="flex items-center justify-between px-4 lg:px-6 py-3 border-b border-border/50">
          <div className="flex items-center gap-2">

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden"
            >
              <Menu className="size-5" />
            </Button>

            <div className="flex items-center bg-muted/50 rounded-xl p-0.5">
              <button
                onClick={() => handleModeChange("study")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === "study"
                  ? "gradient-primary text-white"
                  : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                <BookOpen className="size-3.5" />
                Study
              </button>
              <button
                onClick={() => handleModeChange("motivation")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === "motivation"
                  ? "gradient-primary text-white"
                  : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                <Flame className="size-3.5" />
                Motivation
              </button>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={startNewChat}
            className="lg:hidden"
          >
            <Plus className="size-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-4 md:px-8 py-6 space-y-6">
          {loadingMessages ? (
            <div className="space-y-4 max-w-3xl mx-auto">
              {[...Array(3)].map((_, i) => (
                <Skeleton
                  key={i}
                  className={`h-16 rounded-2xl ${i % 2 === 0 ? "w-3/4" : "w-2/3 ml-auto"}`}
                />
              ))}
            </div>
          ) : messages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-20">
              <div className="size-16 rounded-2xl gradient-primary-soft flex items-center justify-center mb-4">
                <Sparkles className="size-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {mode === "study"
                  ? "Ask me anything about DSA"
                  : "Need some motivation?"}
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                {mode === "study"
                  ? "I can help with algorithms, data structures, problem-solving strategies, and code review."
                  : "I'm here to encourage you, share study tips, and keep you motivated on your coding journey."}
              </p>
              <p className="flex items-center gap-1 text-center text-[10px] text-muted-foreground/50 mt-2 max-w-3xl mx-auto">
                <AlertCircle className="size-2" /><span>AI can make mistakes. Double-check important info.</span>
              </p>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={msg.id || i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === "user"
                      ? "gradient-primary text-white"
                      : "glass-card border-border/30"
                      }`}
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-sm prose-invert max-w-none text-wrap 
                [&_pre]:bg-background/50 [&_pre]:rounded-xl [&_pre]:p-4 
                [&_pre]:whitespace-pre-wrap [&_pre]:break-words 
                [&_code]:text-primary [&_code]:bg-primary/10 
                [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md 
                [&_pre_code]:bg-transparent [&_pre_code]:p-0">

                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {msg.text}
                        </ReactMarkdown>

                      </div>
                    ) : (
                      <p>{msg.text}</p>
                    )}
                  </div>
                </div>
              ))}
              {sending && (
                <div className="flex justify-start">
                  <div className="glass-card rounded-2xl px-4 py-3 border-border/30">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Loader2 className="size-3.5 animate-spin" />
                      Thinking...
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <div className="border-t border-border/50 px-4 md:px-8 py-4">
          <div className="max-w-3xl mx-auto flex items-end gap-3">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                mode === "study"
                  ? "Ask about algorithms, data structures..."
                  : "Tell me about your learning journey..."
              }
              className="flex-1 pt-3 resize-none bg-muted/30 border-border/50 rounded-xl min-h-[44px] max-h-[120px] focus:border-primary"
              rows={1}
              disabled={sending}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || sending}
              className="gradient-primary text-white rounded-xl h-11 w-11 p-0 hover:opacity-90 transition-opacity shrink-0"
            >
              {sending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
            </Button>
          </div>
          <p className="text-center text-xs text-muted-foreground/50 mt-2 max-w-3xl mx-auto">
            ⌘+Enter to send • Powered by Gemini x VantEdge
          </p>
        </div>
      </div>

      <Dialog open={!!pendingMode} onOpenChange={(open) => !open && setPendingMode(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Change Chat Mode?</DialogTitle>
            <DialogDescription>
              Switching the mode will start a new chat session. The current conversation will be saved.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setPendingMode(null)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmModeChange} className="gradient-primary text-white border-0">
              Start New Chat
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!pendingDeleteChatId} onOpenChange={(open) => !open && setPendingDeleteChatId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Chat?</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this chat and all of its messages? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setPendingDeleteChatId(null)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmDelete} variant="destructive">
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
