import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import {
  Brain,
  Database,
  Cpu,
  Bot,
  Code,
  Network,
  Cloud,
  MessageSquare,
} from "lucide-react";

const ArchitectureSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      <Card className="border-none shadow-md hover:shadow-lg transition-all">
        <CardHeader className="pb-2">
          <div className="w-12 h-12 rounded-lg bg-violet-100 flex items-center justify-center mb-4">
            <Brain className="h-6 w-6 text-violet-800" />
          </div>
          <CardTitle className="text-lg">
            Model & Language Understanding
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>LLaMA 3.2 (Meta):</strong> For natural language
                processing and response generation
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>Reinforcement Learning (PPO):</strong> Used to improve
                AI responses based on visitor feedback
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md hover:shadow-lg transition-all">
        <CardHeader className="pb-2">
          <div className="w-12 h-12 rounded-lg bg-violet-100 flex items-center justify-center mb-4">
            <Cpu className="h-6 w-6 text-violet-800" />
          </div>
          <CardTitle className="text-lg">Retrieval & Acceleration</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>Retrieval-Augmented Generation (RAG):</strong> Combines
                document retrieval with generative language modeling
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>MCP:</strong> Efficient retrieval across large-scale
                vector databases
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>Groq:</strong> High-speed AI acceleration for
                ultra-low-latency inference
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md hover:shadow-lg transition-all">
        <CardHeader className="pb-2">
          <div className="w-12 h-12 rounded-lg bg-violet-100 flex items-center justify-center mb-4">
            <Code className="h-6 w-6 text-violet-800" />
          </div>
          <CardTitle className="text-lg">Application Infrastructure</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>Backend:</strong> FastAPI for scalable, asynchronous
                server handling
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>Frontend:</strong> ReactJS with modular UI/UX components
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>Real-Time Communication:</strong> WebSocket-based engine
                for interactive chat
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>Authentication:</strong> OAuth2/JWT for secure session
                handling
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md hover:shadow-lg transition-all">
        <CardHeader className="pb-2">
          <div className="w-12 h-12 rounded-lg bg-violet-100 flex items-center justify-center mb-4">
            <Database className="h-6 w-6 text-violet-800" />
          </div>
          <CardTitle className="text-lg">Data & Storage</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>Document Storage:</strong> AWS S3 for scalable PDF
                management
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                <strong>Metadata & Logs:</strong> PostgreSQL for storing chat
                histories, user feedback, and admin actions
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md hover:shadow-lg transition-all">
        <CardHeader className="pb-2">
          <div className="w-12 h-12 rounded-lg bg-violet-100 flex items-center justify-center mb-4">
            <Bot className="h-6 w-6 text-violet-800" />
          </div>
          <CardTitle className="text-lg">Use Cases</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>Enterprise Knowledgebase Chatbots</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>Technical and IT Support Systems</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>Legal, Financial, or Compliance Portals</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>Healthcare and Academic Knowledge Assistants</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card className="border-none shadow-md hover:shadow-lg transition-all">
        <CardHeader className="pb-2">
          <div className="w-12 h-12 rounded-lg bg-violet-100 flex items-center justify-center mb-4">
            <Cloud className="h-6 w-6 text-violet-800" />
          </div>
          <CardTitle className="text-lg">Future Enhancements</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>Multi-language document support</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>Speech-to-text interaction capabilities</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>
                Integrated analytics dashboard for performance insights
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-800"></span>
              <span>Automated document classification and tagging</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default ArchitectureSection;
