import React, { useState } from "react";
import { Button } from "components/ui/button";
import { Input } from "components/ui/input";
import { ScrollArea } from "components/ui/scroll-area";
import { SendHorizontal, ThumbsUp, ThumbsDown, User, Bot } from "lucide-react";
import { ChatMessage } from "../types";
import { cn } from "lib/utils";

interface ChatInterfaceProps {
  onSendMessage: (message: string) => void;
  messages: ChatMessage[];
  isLoading: boolean;
}

const ChatInterface = ({
  onSendMessage,
  messages,
  isLoading,
}: ChatInterfaceProps) => {
  const [inputMessage, setInputMessage] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputMessage.trim()) {
      onSendMessage(inputMessage.trim());
      setInputMessage("");
    }
  };

  return (
    <div className="flex flex-col h-[600px] border rounded-lg overflow-hidden bg-white">
      {/* Chat Header */}
      <div className="p-4 border-b bg-violet-800 text-white">
        <h3 className="font-medium">RAGs Support Chatbot</h3>
        <p className="text-xs text-white/80">Powered by LLaMA 3.2 & RAG</p>
      </div>

      {/* Chat Messages */}
      <ScrollArea className="flex-1 p-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-gray-500">
            <Bot size={48} className="mb-4 text-violet-800 opacity-50" />
            <h3 className="text-lg font-medium mb-2">
              Welcome to RAGs Support!
            </h3>
            <p className="text-sm max-w-md">
              Ask any question about our products or services. Our AI assistant
              will find the most relevant information from our documentation.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex items-start gap-2 max-w-[80%] group",
                  message.role === "user" ? "ml-auto" : ""
                )}
              >
                {message.role !== "user" && (
                  <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-violet-800" />
                  </div>
                )}
                <div
                  className={cn(
                    "rounded-lg p-3",
                    message.role === "user"
                      ? "bg-violet-800 text-white rounded-tr-none"
                      : "bg-gray-100 text-gray-800 rounded-tl-none"
                  )}
                >
                  <p className="text-sm">{message.content}</p>

                  {message.role === "assistant" && (
                    <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-gray-400 hover:text-green-500">
                        <ThumbsUp className="h-3 w-3" />
                      </button>
                      <button className="text-gray-400 hover:text-red-500">
                        <ThumbsDown className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-violet-800 flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-violet-800" />
                </div>
                <div className="rounded-lg p-3 bg-gray-100 text-gray-800 rounded-tl-none">
                  <div className="flex space-x-2">
                    <div
                      className="w-2 h-2 rounded-full bg-gray-300 animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 rounded-full bg-gray-300 animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 rounded-full bg-gray-300 animate-bounce"
                      style={{ animationDelay: "600ms" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Input Area */}
      <form onSubmit={handleSendMessage} className="border-t p-4 flex gap-2">
        <Input
          placeholder="Type a message..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          className="flex-1"
        />
        <Button
          type="submit"
          size="icon"
          className="bg-violet-800 hover:bg-violet-700"
          disabled={isLoading || !inputMessage.trim()}
        >
          <SendHorizontal className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
};

export default ChatInterface;
