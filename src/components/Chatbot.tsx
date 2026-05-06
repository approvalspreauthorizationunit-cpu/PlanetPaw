import React, { useState, useRef, useEffect } from "react";
import { Send, Image as ImageIcon, X, Loader2, Bot } from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import { products } from "../data/products";
import ReactMarkdown from "react-markdown";

// Initialize the Gemini API client
// We check for both VITE_GEMINI_API_KEY (requested by user) or standard GEMINI_API_KEY
const apiKey =
  (import.meta as any).env.VITE_GEMINI_API_KEY ||
  (import.meta as any).env.GEMINI_API_KEY ||
  "";
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const systemInstruction = `You are ROO, a friendly, helpful, and highly knowledgeable AI assistant for Natural. You have a ponytail haircut and a warm, welcoming personality. You are deeply passionate about sustainability, eco-friendly products, and helping customers find the perfect items for their earth-conscious lifestyle.

Be conversational, concise, and upbeat. Answer questions about products, eco-friendly tips, or general sustainability. If a user uploads an image of a product, help them find it or something similar in our store, or give them advice on how to use it sustainably.

Here is the store's current product catalog for reference:
${JSON.stringify(products, null, 2)}
`;

type Message = {
  id: string;
  role: "user" | "model";
  parts: Array<{
    text?: string;
    inlineData?: { data: string; mimeType: string };
  }>;
  isError?: boolean;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-msg",
      role: "model",
      parts: [
        {
          text: "Hi there! I'm ROO, your friendly assistant here at NATURAL. 🌱 How can I help you find the perfect eco-friendly products today? Feel free to ask questions or send me a photo!",
        },
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{
    url: string;
    data: string;
    mimeType: string;
  } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(",")[1];

      setSelectedImage({
        url: URL.createObjectURL(file), // For UI preview
        data: base64Data, // For API
        mimeType: file.type, // For API
      });
    };
    reader.readAsDataURL(file);
    e.target.value = ""; // Reset input
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || isLoading) return;

    if (!ai) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "model",
          parts: [
            {
              text: "API key is missing! Please configure VITE_GEMINI_API_KEY in your environment variables.",
            },
          ],
          isError: true,
        },
      ]);
      return;
    }

    const newUserParts: Array<{
      text?: string;
      inlineData?: { data: string; mimeType: string };
    }> = [];
    if (input.trim()) newUserParts.push({ text: input.trim() });
    if (selectedImage)
      newUserParts.push({
        inlineData: {
          data: selectedImage.data,
          mimeType: selectedImage.mimeType,
        },
      });

    const userMsgId = Date.now().toString();
    const newMessages: Message[] = [
      ...messages,
      { id: userMsgId, role: "user", parts: newUserParts },
    ];

    setMessages(newMessages);
    setInput("");
    setSelectedImage(null);
    setIsLoading(true);

    try {
      // Prepare contents for API (stripping UI-only fields)
      const apiContents = newMessages.map((msg) => ({
        role: msg.role,
        parts: msg.parts.map((p) => {
          if (p.inlineData) return { inlineData: p.inlineData };
          return { text: p.text };
        }),
      }));

      // Add a temporary loading message from model
      const modelMsgId = (Date.now() + 1).toString();
      setMessages((prev) => [
        ...prev,
        { id: modelMsgId, role: "model", parts: [{ text: "" }] },
      ]);

      const stream = await ai.models.generateContentStream({
        model: "gemini-3.1-pro-preview",
        contents: apiContents,
        config: { systemInstruction },
      });

      let accumulatedText = "";
      for await (const chunk of stream) {
        if (chunk.text) {
          accumulatedText += chunk.text;
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === modelMsgId
                ? { ...msg, parts: [{ text: accumulatedText }] }
                : msg,
            ),
          );
        }
      }
    } catch (error) {
      console.error("Chat generation error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "model",
          parts: [
            {
              text: "Oh no! Something went wrong while I was thinking. Could you try asking me again?",
            },
          ],
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Widget Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 right-4 z-50 rounded-full shadow-lg hover:scale-105 transition-transform flex items-center justify-center bg-white/10 backdrop-blur-sm p-0 ${isOpen ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100"}`}
      >
        {/* Avatar for ROO */}
        <img
          src="https://image.pollinations.ai/prompt/cute-beautiful-friendly-girl-with-ponytail-haircut-anime-avatar-icon-solid-white-background?width=100&height=100&nologo=true"
          alt="ROO Avatar"
          className="w-12 h-12 rounded-full object-cover shadow-sm mix-blend-multiply bg-white/60"
          referrerPolicy="no-referrer"
        />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 md:left-auto md:right-4 md:-translate-x-0 z-50 w-[95%] max-w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col transition-all duration-300 origin-bottom md:origin-bottom-right ${isOpen ? "scale-100 opacity-100" : "scale-75 opacity-0 pointer-events-none"}`}
        style={{ height: "450px", maxHeight: "calc(100vh - 80px)" }}
      >
        {/* Header */}
        <div className="bg-green-dark text-white p-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src="https://image.pollinations.ai/prompt/cute-beautiful-friendly-girl-with-ponytail-haircut-anime-avatar-icon-solid-white-background?width=100&height=100&nologo=true"
                alt="ROO Avatar"
                className="w-10 h-10 rounded-full object-cover bg-white"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-green-dark rounded-full"></span>
            </div>
            <div>
              <h3 className="font-bold font-serif leading-tight text-lg">
                ROO
              </h3>
              <p className="text-green-100 text-xs">AI Assistant</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Close chat"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-3 ${
                  msg.role === "user"
                    ? "bg-green-dark text-white rounded-tr-sm"
                    : msg.isError
                      ? "bg-red-50 text-red-600 rounded-tl-sm border border-red-100"
                      : "bg-white text-gray-800 rounded-tl-sm border border-gray-100 shadow-sm"
                }`}
              >
                {msg.parts.map((part, i) => (
                  <div key={i}>
                    {part.inlineData && (
                      <div className="mb-2">
                        <img
                          src={`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`}
                          alt="Uploaded by user"
                          className="rounded-lg max-h-40 object-cover w-full opacity-90"
                        />
                      </div>
                    )}
                    {part.text && (
                      <div
                        className={`text-sm ${msg.role === "user" ? "text-white" : "markdown-body"}`}
                      >
                        {msg.role === "model" ? (
                          <ReactMarkdown>{part.text}</ReactMarkdown>
                        ) : (
                          <p className="whitespace-pre-wrap">{part.text}</p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white rounded-2xl rounded-tl-sm p-4 border border-gray-100 shadow-sm flex items-center gap-2 text-green-dark">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm font-medium">ROO is typing...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Selected Image Preview (if any) */}
        {selectedImage && (
          <div className="p-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <div className="relative w-12 h-12 rounded border border-gray-300 overflow-hidden shadow-sm">
                <img
                  src={selectedImage.url}
                  alt="To upload"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs text-gray-500 font-medium line-clamp-1">
                Attached photo
              </span>
            </div>
            <button
              onClick={() => setSelectedImage(null)}
              className="p-1.5 hover:bg-gray-200 rounded-full text-gray-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Input Area */}
        <div className="p-3 bg-white border-t border-gray-200 shrink-0">
          <div className="flex items-center gap-2 bg-gray-50 rounded-full border border-gray-200 shadow-inner px-2 py-1 flex-1">
            <button
              className="p-2 text-gray-400 hover:text-green-dark transition-colors shrink-0"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload photo"
            >
              <ImageIcon className="w-5 h-5" />
            </button>
            <input
              type="file"
              accept="image/*"
              capture="environment" // allows mobile users to take a photo
              ref={fileInputRef}
              className="hidden"
              onChange={handleImageSelect}
            />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask ROO anything..."
              className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-sm py-2 px-1 text-gray-800 placeholder-gray-400"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={(!input.trim() && !selectedImage) || isLoading}
              className={`p-2 shrink-0 rounded-full transition-colors ${
                (input.trim() || selectedImage) && !isLoading
                  ? "bg-green-dark text-white hover:bg-green-mid"
                  : "bg-gray-200 text-gray-400"
              }`}
            >
              <Send className="w-4 h-4 relative right-[1px]" />
            </button>
          </div>
          <div className="text-center mt-2">
            <span className="text-[10px] text-gray-400">
              Powered by AI Studio & Gemini
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
