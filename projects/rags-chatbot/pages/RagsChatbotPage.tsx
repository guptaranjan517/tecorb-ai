"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Brain,
  Database,
  Code,
  MessageSquare,
  Play,
  Shield,
  Users,
  Bot,
  Server,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { Button } from "components/ui/button";
import { Separator } from "components/ui/separator";
import ArchitectureSection from "../components/ArchitectureSection";
import ChatInterface from "../components/ChatInterface";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { ChatMessage } from "../types";

const RagsChatbotPage = () => {
  const router = useRouter();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock function for demo
  const handleSendMessage = (content: string) => {
    setIsLoading(true);

    // Add user message
    const userMessage: ChatMessage = {
      id: uuidv4(),
      content,
      role: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI response after delay
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: uuidv4(),
        content: `This is a simulated response to your query: "${content}". In the live version, I would retrieve relevant information from your PDF knowledge base using RAG technology and LLaMA 3.2.`,
        role: "assistant",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  // Set SEO meta tags
  useEffect(() => {
    document.title = "AI-Powered RAGs Support Chatbot | Tecorb";

    // Meta tags for SEO
    const metaTags = [
      {
        name: "description",
        content:
          "Revolutionize Customer Support with RAG, LLaMA 3.2 & Real-Time Admin Controls. AI-powered chatbot for PDF-based assistance.",
      },
      {
        name: "keywords",
        content:
          "RAG Chatbot, LLaMA 3.2, Customer Support, AI Chatbot, PDF Chatbot, Knowledge Base, MCP, Groq",
      },
      {
        property: "og:title",
        content: "AI-Powered RAGs Support Chatbot | Tecorb",
      },
      {
        property: "og:description",
        content:
          "Revolutionize Customer Support with RAG, LLaMA 3.2 & Real-Time Admin Controls. AI-powered chatbot for PDF-based assistance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "AI-Powered RAGs Support Chatbot | Tecorb",
      },
      {
        name: "twitter:description",
        content:
          "Revolutionize Customer Support with RAG, LLaMA 3.2 & Real-Time Admin Controls. AI-powered chatbot for PDF-based assistance.",
      },
    ];

    metaTags.forEach((tag) => {
      let metaElement = document.querySelector(
        `meta[${tag.name ? "name" : "property"}="${tag.name || tag.property}"]`
      );
      if (!metaElement) {
        metaElement = document.createElement("meta");
        if (tag.name) metaElement.setAttribute("name", tag.name);
        if (tag.property) metaElement.setAttribute("property", tag.property);
        document.head.appendChild(metaElement);
      }
      metaElement.setAttribute("content", tag.content);
    });

    // Clean up
    return () => {
      metaTags.forEach((tag) => {
        const selector = tag.name
          ? `meta[name="${tag.name}"]`
          : `meta[property="${tag.property}"]`;
        const element = document.querySelector(selector);
        if (element) element.removeAttribute("content");
      });
    };
  }, []);

  return (
    <div className="pt-32 pb-20 bg-tecorb-dark-bg text-white">
      <div className="container mx-auto px-4">
        <Button
          variant="ghost"
          className="mb-6 text-tecorb-purple hover:text-tecorb-purple/80"
          onClick={() => router.push("/projects")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
        </Button>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-white">
            Chat Support System – AI-Powered PDF-Based Assistance
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-tecorb-purple to-tecorb-blue mx-auto mb-6"></div>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Revolutionize Customer Support with RAG, LLaMA 3.2 & Real-Time Admin
            Controls
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-2">
            {/* Introduction Section */}
            <section className="mb-12 glass-card p-8 rounded-lg">
              <div className="prose max-w-none">
                <p className="text-lg text-gray-300">
                  At Tecorb Technologies, we present our advanced Chat Support
                  System, engineered to deliver intelligent responses by
                  leveraging over 500+ domain-specific PDF documents. This
                  Retrieval-Augmented Generation (RAG) based chatbot enables
                  seamless interactions with visitors through cutting-edge AI
                  technologies like MCP, Groq, Meta's LLaMA 3.2, and
                  Reinforcement Learning to ensure continuously optimized
                  results.
                </p>
              </div>
            </section>

            {/* Interactive Demo Section */}
            <section className="mb-12 glass-card p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                Try It Yourself
              </h2>
              <p className="mb-6 text-gray-300">
                Experience our RAGs chatbot firsthand. Ask questions and see how
                it retrieves information from our knowledge base in real-time:
              </p>
              <div className="bg-tecorb-darker-bg/60 p-6 rounded-lg shadow-inner">
                <ChatInterface
                  onSendMessage={handleSendMessage}
                  messages={messages}
                  isLoading={isLoading}
                />
              </div>
            </section>

            {/* How It Works Section */}
            <section className="mb-12 glass-card p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                How It Works
              </h2>
              <p className="mb-6 text-gray-300">
                Our system leverages the power of Retrieval-Augmented Generation
                (RAG) to combine efficient document retrieval with
                state-of-the-art language generation:
              </p>

              <div className="border-l-2 border-tecorb-purple/30 pl-6 space-y-8">
                <div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-tecorb-purple rounded-full -ml-[1.65rem] mr-4"></div>
                    <h3 className="text-xl font-bold text-tecorb-purple">
                      Document Indexing
                    </h3>
                  </div>
                  <p className="mt-2 text-gray-300">
                    PDFs are parsed and converted into retrievable knowledge
                    chunks using semantic vectorization.
                  </p>
                </div>

                <div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-tecorb-purple rounded-full -ml-[1.65rem] mr-4"></div>
                    <h3 className="text-xl font-bold text-tecorb-purple">
                      Query Processing
                    </h3>
                  </div>
                  <p className="mt-2 text-gray-300">
                    LLaMA 3.2 interprets visitor queries with deep contextual
                    understanding.
                  </p>
                </div>

                <div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-tecorb-purple rounded-full -ml-[1.65rem] mr-4"></div>
                    <h3 className="text-xl font-bold text-tecorb-purple">
                      Retrieval and Generation
                    </h3>
                  </div>
                  <div className="mt-2 space-y-2 text-gray-300">
                    <p className="flex items-start">
                      <span className="h-4 w-4 rounded-full bg-tecorb-purple/10 flex items-center justify-center mr-2 mt-1">
                        <span className="h-2 w-2 rounded-full bg-tecorb-purple"></span>
                      </span>
                      Using high-speed Groq accelerators, MCP retrieves the most
                      relevant chunks from the indexed documents.
                    </p>
                    <p className="flex items-start">
                      <span className="h-4 w-4 rounded-full bg-tecorb-purple/10 flex items-center justify-center mr-2 mt-1">
                        <span className="h-2 w-2 rounded-full bg-tecorb-purple"></span>
                      </span>
                      LLaMA 3.2 then generates a natural-language response using
                      this context.
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-tecorb-purple rounded-full -ml-[1.65rem] mr-4"></div>
                    <h3 className="text-xl font-bold text-tecorb-purple">
                      Learning from Feedback
                    </h3>
                  </div>
                  <div className="mt-2 space-y-2 text-gray-300">
                    <p className="flex items-start">
                      <span className="h-4 w-4 rounded-full bg-tecorb-purple/10 flex items-center justify-center mr-2 mt-1">
                        <span className="h-2 w-2 rounded-full bg-tecorb-purple"></span>
                      </span>
                      A reinforcement learning loop fine-tunes the model using
                      feedback collected from user interactions.
                    </p>
                    <p className="flex items-start">
                      <span className="h-4 w-4 rounded-full bg-tecorb-purple/10 flex items-center justify-center mr-2 mt-1">
                        <span className="h-2 w-2 rounded-full bg-tecorb-purple"></span>
                      </span>
                      Chat quality improves over time, adapting to new domains
                      and user expectations.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Admin Panel Capabilities */}
            <section className="mb-12 glass-card p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                Admin Panel Capabilities
              </h2>
              <p className="mb-6 text-gray-300">
                A powerful backend interface designed for control, visibility,
                and intelligent intervention.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-bg to-tecorb-dark-card">
                  <div className="flex items-start mb-4">
                    <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4">
                      <Shield className="h-5 w-5 text-tecorb-purple" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-tecorb-purple">
                        Admin Login
                      </h3>
                      <p className="text-gray-300">
                        Secure authentication grants access to document
                        management and chat monitoring.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-bg to-tecorb-dark-card">
                  <div className="flex items-start mb-4">
                    <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4">
                      <Database className="h-5 w-5 text-tecorb-purple" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-tecorb-purple">
                        PDF Management
                      </h3>
                      <p className="text-gray-300">
                        Admins can upload, update, and delete PDF documents in
                        real time.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-bg to-tecorb-dark-card">
                  <div className="flex items-start mb-4">
                    <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4">
                      <MessageSquare className="h-5 w-5 text-tecorb-purple" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-tecorb-purple">
                        Chat Supervision
                      </h3>
                      <div className="space-y-2">
                        <p className="text-gray-300">
                          All conversations between visitors and the AI are
                          logged and viewable.
                        </p>
                        <p className="text-gray-300">
                          Enables auditing and quality checks on AI performance.
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-bg to-tecorb-dark-card">
                  <div className="flex items-start mb-4">
                    <div className="h-10 w-10 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-4">
                      <Users className="h-5 w-5 text-tecorb-purple" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-tecorb-purple">
                        Live Chat Takeover
                      </h3>
                      <p className="text-gray-300">
                        Admins can step in and take over ongoing AI
                        conversations when needed, ensuring seamless issue
                        resolution.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </section>

            {/* Visitor Interface */}
            <section className="mb-12 glass-card p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                Visitor Interface
              </h2>
              <p className="mb-6 text-gray-300">
                The visitor-facing chat interface is designed for simplicity,
                speed, and accuracy.
              </p>

              <div className="space-y-6">
                <Card className="p-6 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-bg to-tecorb-dark-card">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Bot className="h-8 w-8 text-tecorb-purple" />
                    </div>
                    <div className="ml-6">
                      <h3 className="text-xl font-bold mb-2 text-tecorb-purple">
                        Conversational AI Chat
                      </h3>
                      <p className="text-gray-300">
                        Users interact in natural language and receive precise
                        answers derived from the 500+ document database.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-bg to-tecorb-dark-card">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Shield className="h-8 w-8 text-tecorb-purple" />
                    </div>
                    <div className="ml-6">
                      <h3 className="text-xl font-bold mb-2 text-tecorb-purple">
                        Chat Feedback
                      </h3>
                      <p className="text-gray-300">
                        Visitors can rate the AI's performance, directly
                        impacting future responses via reinforcement learning.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-bg to-tecorb-dark-card">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Users className="h-8 w-8 text-tecorb-purple" />
                    </div>
                    <div className="ml-6">
                      <h3 className="text-xl font-bold mb-2 text-tecorb-purple">
                        Human Support Escalation
                      </h3>
                      <p className="text-gray-300">
                        Visitors can request human intervention, prompting the
                        admin to take over the session if required.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </section>

            {/* Technical Architecture */}
            <section className="mb-12 glass-card p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                Technical Architecture Overview
              </h2>
              <p className="mb-6 text-gray-300">
                Our system architecture is robust, scalable, and optimized for
                high-performance AI operations.
              </p>

              <ArchitectureSection />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold mb-4 text-tecorb-purple">
                    Model & Language Understanding
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <div className="h-5 w-5 rounded-full bg-tecorb-purple/10 flex items-center justify-center mr-3 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-tecorb-purple"></div>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-200">
                          LLaMA 3.2 (Meta):
                        </span>
                        <span className="text-gray-300">
                          {" "}
                          For natural language processing and response
                          generation.
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="h-5 w-5 rounded-full bg-tecorb-purple/10 flex items-center justify-center mr-3 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-tecorb-purple"></div>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-200">
                          Reinforcement Learning (PPO):
                        </span>
                        <span className="text-gray-300">
                          {" "}
                          Used to improve AI responses based on visitor
                          feedback.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold mb-4 text-tecorb-purple">
                    Retrieval & Acceleration
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <div className="h-5 w-5 rounded-full bg-tecorb-purple/10 flex items-center justify-center mr-3 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-tecorb-purple"></div>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-200">
                          Retrieval-Augmented Generation (RAG):
                        </span>
                        <span className="text-gray-300">
                          {" "}
                          Combines document retrieval with generative language
                          modeling.
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="h-5 w-5 rounded-full bg-tecorb-purple/10 flex items-center justify-center mr-3 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-tecorb-purple"></div>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-200">
                          MCP (Memory-Centric Processor):
                        </span>
                        <span className="text-gray-300">
                          {" "}
                          Efficient retrieval across large-scale vector
                          databases.
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="h-5 w-5 rounded-full bg-tecorb-purple/10 flex items-center justify-center mr-3 mt-0.5">
                        <div className="h-2 w-2 rounded-full bg-tecorb-purple"></div>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-200">
                          Groq:
                        </span>
                        <span className="text-gray-300">
                          {" "}
                          High-speed AI acceleration for ultra-low-latency
                          inference.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="my-8 bg-tecorb-purple/20" />

              <h3 className="text-2xl font-bold mb-4 text-tecorb-purple">
                Application Infrastructure
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <Card className="p-4 shadow-lg border-none bg-tecorb-dark-card/80">
                  <div className="flex items-center">
                    <Server className="h-5 w-5 text-tecorb-purple mr-3" />
                    <div>
                      <span className="font-semibold text-gray-200">
                        Backend:
                      </span>
                      <span className="text-gray-300">
                        {" "}
                        FastAPI for scalable, asynchronous server handling.
                      </span>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 shadow-lg border-none bg-tecorb-dark-card/80">
                  <div className="flex items-center">
                    <Code className="h-5 w-5 text-tecorb-purple mr-3" />
                    <div>
                      <span className="font-semibold text-gray-200">
                        Frontend:
                      </span>
                      <span className="text-gray-300">
                        {" "}
                        ReactJS with modular UI/UX components.
                      </span>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 shadow-lg border-none bg-tecorb-dark-card/80">
                  <div className="flex items-center">
                    <MessageSquare className="h-5 w-5 text-tecorb-purple mr-3" />
                    <div>
                      <span className="font-semibold text-gray-200">
                        Real-Time Communication:
                      </span>
                      <span className="text-gray-300">
                        {" "}
                        WebSocket-based engine for interactive chat.
                      </span>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 shadow-lg border-none bg-tecorb-dark-card/80">
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 text-tecorb-purple mr-3" />
                    <div>
                      <span className="font-semibold text-gray-200">
                        Authentication:
                      </span>
                      <span className="text-gray-300">
                        {" "}
                        OAuth2/JWT for secure session handling.
                      </span>
                    </div>
                  </div>
                </Card>
              </div>

              <h3 className="text-2xl font-bold mb-4 text-tecorb-purple">
                Data & Storage
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-4 shadow-lg border-none bg-tecorb-dark-card/80">
                  <div className="flex items-center">
                    <Database className="h-5 w-5 text-tecorb-purple mr-3" />
                    <div>
                      <span className="font-semibold text-gray-200">
                        Document Storage:
                      </span>
                      <span className="text-gray-300">
                        {" "}
                        AWS S3 for scalable PDF management.
                      </span>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 shadow-lg border-none bg-tecorb-dark-card/80">
                  <div className="flex items-center">
                    <Database className="h-5 w-5 text-tecorb-purple mr-3" />
                    <div>
                      <span className="font-semibold text-gray-200">
                        Metadata & Logs:
                      </span>
                      <span className="text-gray-300">
                        {" "}
                        PostgreSQL for storing chat histories, user feedback,
                        and admin actions.
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            </section>

            {/* Use Cases */}
            <section className="mb-12 glass-card p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                Use Cases
              </h2>
              <p className="mb-6 text-gray-300">
                This Chat Support system is ideal for organizations seeking
                intelligent, scalable, document-based support:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-4 shadow-lg border-none bg-tecorb-dark-card/70">
                  <div className="flex items-center">
                    <MessageSquare className="h-5 w-5 text-tecorb-purple mr-3" />
                    <span className="text-tecorb-purple">
                      Enterprise Knowledgebase Chatbots
                    </span>
                  </div>
                </Card>

                <Card className="p-4 shadow-lg border-none bg-tecorb-dark-card/70">
                  <div className="flex items-center">
                    <Server className="h-5 w-5 text-tecorb-purple mr-3" />
                    <span className="text-tecorb-purple">
                      Technical and IT Support Systems
                    </span>
                  </div>
                </Card>

                <Card className="p-4 shadow-lg border-none bg-tecorb-dark-card/70">
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 text-tecorb-purple mr-3" />
                    <span className="text-tecorb-purple">
                      Legal, Financial, or Compliance Portals
                    </span>
                  </div>
                </Card>

                <Card className="p-4 shadow-lg border-none bg-tecorb-dark-card/70">
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-tecorb-purple mr-3" />
                    <span className="text-tecorb-purple">
                      Healthcare and Academic Knowledge Assistants
                    </span>
                  </div>
                </Card>
              </div>
            </section>

            {/* Future Enhancements */}
            <section className="glass-card p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6 text-tecorb-purple">
                Future Enhancements
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-card/70 to-tecorb-dark-bg">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3">
                      <span className="text-lg font-semibold text-tecorb-purple">
                        1
                      </span>
                    </div>
                    <span className="text-gray-300">
                      Multi-language document support
                    </span>
                  </div>
                </Card>

                <Card className="p-4 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-card/70 to-tecorb-dark-bg">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3">
                      <span className="text-lg font-semibold text-tecorb-purple">
                        2
                      </span>
                    </div>
                    <span className="text-gray-300">
                      Speech-to-text interaction capabilities
                    </span>
                  </div>
                </Card>

                <Card className="p-4 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-card/70 to-tecorb-dark-bg">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3">
                      <span className="text-lg font-semibold text-tecorb-purple">
                        3
                      </span>
                    </div>
                    <span className="text-gray-300">
                      Integrated analytics dashboard
                    </span>
                  </div>
                </Card>

                <Card className="p-4 shadow-lg border-none bg-gradient-to-br from-tecorb-dark-card/70 to-tecorb-dark-bg">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-tecorb-purple/20 flex items-center justify-center mr-3">
                      <span className="text-lg font-semibold text-tecorb-purple">
                        4
                      </span>
                    </div>
                    <span className="text-gray-300">
                      Automated document classification
                    </span>
                  </div>
                </Card>
              </div>
            </section>
          </div>

          {/* Right Column (Sidebar) */}
          <div className="lg:col-span-1">
            {/* Interested in this project? Card */}
            <Card className="p-6 shadow-lg border-none bg-white mb-6 sticky top-32">
              <h3 className="font-bold text-xl mb-4 text-violet-800">
                Interested in this project?
              </h3>
              <div className="space-y-4">
                <Button className="w-full bg-tecorb-purple hover:bg-tecorb-deep-purple text-white">
                  Request a Quotation
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-tecorb-purple text-tecorb-purple hover:bg-tecorb-purple/10"
                >
                  Schedule a Demo
                </Button>
                <Button
                  variant="ghost"
                  className="w-full text-tecorb-purple hover:bg-tecorb-purple/10"
                >
                  Try Interactive Demo <Play className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>

            {/* Pricing Card */}
            <Card className="p-6 shadow-lg border-none bg-white mb-6">
              <h3 className="font-bold text-xl mb-4 text-violet-800">
                Pricing
              </h3>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-tecorb-purple/20 to-tecorb-purple/10 p-6 rounded-lg">
                  <h4 className="text-lg font-medium mb-2 text-violet-800">
                    Fixed Project Price
                  </h4>
                  <div className="text-3xl font-bold text-tecorb-purple">
                    $1,500
                  </div>
                  <p className="text-gray-700 mt-2">
                    Complete project implementation
                  </p>
                </div>
                <div className="bg-gradient-to-r from-tecorb-purple/20 to-tecorb-purple/10 p-6 rounded-lg">
                  <h4 className="text-lg font-medium mb-2 text-violet-800">
                    Hourly Rate
                  </h4>
                  <div className="text-3xl font-bold text-tecorb-purple">
                    $20<span className="text-lg">/hour</span>
                  </div>
                  <p className="text-gray-700 mt-2">
                    For customizations & maintenance
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RagsChatbotPage;
