import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { Badge } from "components/ui/badge";
import { FileText } from "lucide-react";

const KeyFeaturesSection = () => {
  return (
    <Card className="bg-zinc-800/50 border-zinc-700">
      <CardHeader>
        <CardTitle className="flex items-center text-tecorb-purple">
          <FileText className="mr-2 h-5 w-5" />
          Key Features
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-start">
            <Badge className="bg-tecorb-purple/20 text-tecorb-purple mr-3 mt-1">
              RAG
            </Badge>
            <div>
              <h4 className="font-semibold text-white">
                RAG (Retrieval-Augmented Generation)
              </h4>
              <p className="text-sm text-zinc-300 mb-2">
                Combines intelligent document retrieval with AI generation to
                produce contextually accurate answers.
              </p>
              <p className="text-sm text-zinc-300 mb-1">
                Powered by LangChain, enabling dynamic retrieval pipelines and
                multi-step reasoning.
              </p>
              <p className="text-sm text-zinc-300 mb-1">
                <strong>Model Context Protocol (MCP):</strong> Maintains
                persistent context, roles, and session state across
                interactions, ensuring coherent multi-turn dialogues and
                admin-level traceability.
              </p>
              <p className="text-sm text-zinc-300">
                <strong>LangChain Framework:</strong> Orchestrates prompt
                templates, vector stores, and external tool integrations for a
                modular and extensible RAG pipeline.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <Badge className="bg-blue-500/20 text-blue-400 mr-3 mt-1">
              LLM
            </Badge>
            <div>
              <h4 className="font-semibold text-white">
                LLM Model (Current system uses LLaMA 3.2 Integration with Groq)
              </h4>
              <p className="text-sm text-zinc-300 mb-1">
                (can use any LLM model with versions)
              </p>
              <p className="text-sm text-zinc-300 mb-1">
                Built on Meta's latest LLaMA 3.2 model, delivering
                high-performance, natural language interactions.
              </p>
              <p className="text-sm text-zinc-300">
                Context switching and memory handled via Model Context Protocol
                (MCP) for enhanced multi-turn conversations.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <Badge className="bg-green-500/20 text-green-400 mr-3 mt-1">
              KB
            </Badge>
            <div>
              <h4 className="font-semibold text-white">
                Document Knowledge Base
              </h4>
              <p className="text-sm text-zinc-300 mb-1">
                Supports uploading and processing of 500+ PDFs to build a
                robust, queryable knowledge base.
              </p>
              <p className="text-sm text-zinc-300">
                Integrated with LangChain document loaders and vector store
                orchestration.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <Badge className="bg-purple-500/20 text-purple-400 mr-3 mt-1">
              Admin
            </Badge>
            <div>
              <h4 className="font-semibold text-white">
                Admin Panel & Controls
              </h4>
              <p className="text-sm text-zinc-300 mb-1">
                Includes real-time chat monitoring, human-in-the-loop chat
                takeover, and document management.
              </p>
              <p className="text-sm text-zinc-300">
                Supports model context tracing and role-based access to system
                memory via MCP.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <Badge className="bg-orange-500/20 text-orange-400 mr-3 mt-1">
              RLHF
            </Badge>
            <div>
              <h4 className="font-semibold text-white">
                Adaptive Learning Engine
              </h4>
              <p className="text-sm text-zinc-300 mb-1">
                Uses Reinforcement Learning with Human Feedback (RLHF) to
                continually refine model responses.
              </p>
              <p className="text-sm text-zinc-300">
                Works in conjunction with MCP to track session feedback and
                improve long-term model behaviour.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default KeyFeaturesSection;
