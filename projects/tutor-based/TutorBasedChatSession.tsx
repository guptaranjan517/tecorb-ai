import { Button } from "components/ui/button";
import { Input } from "components/ui/input";
import { Fragment } from "react";
import { Message } from "./TutorBasedForm";
import { format } from "date-fns";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import ReactMarkdown, { Components } from "react-markdown";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { CSSProperties, ReactNode } from "react";

// Type for the code component props
export interface CodeComponentProps {
  node?: any;
  inline?: boolean;
  className?: string;
  children?: ReactNode;
  [key: string]: any;
}

// Type assertion for the theme
const codeStyle = atomDark as unknown as { [key: string]: CSSProperties };

export const formatMessageContent = (content: string) => {
  // If content contains code blocks or tables, use ReactMarkdown with SyntaxHighlighter
  if (content.includes("```") || content.includes("|")) {
    return (
      <div className="prose prose-invert max-w-none">
        <ReactMarkdown
          components={{
            code({ node, className, children, ...props }: CodeComponentProps) {
              const match = /language-(\w+)/.exec(className || "");

              const isInline = props.inline || false;
              if (!isInline && match) {
                return (
                  <div key={node?.position?.start.offset} className="my-2">
                    <SyntaxHighlighter
                      style={codeStyle}
                      language={match[1]}
                      PreTag="div"
                      customStyle={{
                        margin: 0,
                        borderRadius: "0.375rem",
                        fontSize: "0.875rem",
                      }}
                      {...props}
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  </div>
                );
              }

              return (
                <code className="bg-zinc-700 px-1 py-0.5 rounded text-sm">
                  {children}
                </code>
              );
            },
            table({ children }) {
              return (
                <div className="overflow-x-auto my-4">
                  <table className="min-w-full border border-zinc-700">
                    {children}
                  </table>
                </div>
              );
            },
            th({ children }) {
              return (
                <th className="border border-zinc-600 px-4 py-2 text-left bg-zinc-800">
                  {children}
                </th>
              );
            },
            td({ children }) {
              return (
                <td className="border border-zinc-600 px-4 py-2">{children}</td>
              );
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    );
  }

  // For plain text, just return it with proper line breaks
  return content.split("\n").map((line, i) => (
    <p key={i} className="mb-2 last:mb-0">
      {line}
    </p>
  ));
};

const TutorBasedChatSession = ({
  messages,
  handleSendMessage,
  isLoading,
  message,
  setMessage,
}: {
  messages: Message[];
  handleSendMessage: () => void;
  isLoading: boolean;
  message: string;
  setMessage: (message: string) => void;
}) => {
  return (
    <Fragment>
      <div className="bg-zinc-900/50 rounded-lg p-4 h-[580px] overflow-y-auto mb-4">
        {messages.map((message) => (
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
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask me anything about our services..."
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          className="bg-zinc-700 border-zinc-600"
        />
        <Button
          onClick={handleSendMessage}
          disabled={isLoading || !message.trim()}
          className="bg-tecorb-purple hover:bg-tecorb-purple/90"
        >
          Send
        </Button>
      </div>
    </Fragment>
  );
};

export default TutorBasedChatSession;
