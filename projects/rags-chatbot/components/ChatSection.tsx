"use client";
import { Button } from "components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { Bot } from "lucide-react";
import { Input } from "components/ui/input";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { envConfig } from "config/envConfig";
import { format } from "date-fns";
import { formatMessageContent } from "projects/tutor-based/TutorBasedChatSession";
export interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}
const ChatSection = () => {
  const [messageList, setMessageList] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const [token, setToken] = useState<string>("xzczx");

  useEffect(() => {
    generateToken();
  }, []);

  const generateToken = async () => {
    try {
      const response = await axios.post(
        `${envConfig.apiUrlRag}/generate-token`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log({ response });
      setToken(response.data.access_token);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async () => {
    if (!token) {
      generateToken();
      return;
    }

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: query,
      timestamp: new Date().toISOString(),
    };

    setIsLoading(true);
    if (!query) {
      setIsLoading(false);
      toast.error("Please fill all the fields", {
        toastId: "fill-all-fields",
      });
      return;
    }

    try {
      const payload = {
        query,
      };

      const response = await axios.post(
        `${envConfig.apiUrlRag}/query`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log({ response });

      if (response.status === 200) {
        const assistantMessage: Message = {
          id: Date.now() + 1,
          role: "assistant",
          content: response.data.response, // Assuming the API returns the assistant's response directly
          timestamp: new Date().toISOString(),
        };

        setMessageList((prev) => [...prev, userMessage, assistantMessage]);
        setIsLoading(false);
        setQuery("");
      }
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      toast.error("Something went wrong", {
        toastId: "something-went-wrong",
      });
    }
  };

  return (
    <Card className="bg-zinc-800/50 border-zinc-700">
      <CardHeader>
        <CardTitle className="flex items-center text-tecorb-purple">
          <Bot className="mr-2 h-5 w-5" />
          Live Chat Demo
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="bg-zinc-900/50 rounded-lg p-4 h-[580px] overflow-y-auto mb-4">
          {messageList.map((message) => (
            <div
              key={message.id}
              className={`mb-4 ${
                message.role === "user" ? "text-right" : "text-left"
              }`}
            >
              <div
                className={`inline-block p-3 rounded-lg max-w-xs ${
                  message.role === "user"
                    ? "bg-tecorb-purple text-white"
                    : "bg-zinc-700 text-zinc-200"
                }`}
              >
                {formatMessageContent(message.content)}
              </div>
              <div className="text-xs text-zinc-500 mt-1">
                {format(new Date(message.timestamp), "hh:mm a")}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="text-left">
              <div className="inline-block p-3 rounded-lg bg-zinc-700 text-zinc-200">
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-tecorb-purple mr-2"></div>
                  AI is thinking...
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask me anything about our services..."
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            className="bg-zinc-700 border-zinc-600"
          />
          <Button
            onClick={handleSubmit}
            disabled={isLoading || !query.trim()}
            className="bg-tecorb-purple hover:bg-tecorb-purple/90"
          >
            Send
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChatSection;
