"use client";
import { useState } from "react";
import {
  ArrowLeft,
  Network,
  Workflow,
  Bot,
  Settings,
  Play,
  Clock,
  CheckCircle,
  Download,
  Upload,
} from "lucide-react";
import { Button } from "components/ui/button";
import { Label } from "components/ui/label";
import WorkflowBuilder from "components/WorkflowBuilder";
import { Input } from "components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { useRouter } from "next/navigation";

const MultiAgentUIToolProjectPage = () => {
  const route = useRouter();
  const [workflowName, setWorkflowName] = useState("Email Automation Workflow");
  const [triggerType, setTriggerType] = useState("webhook");
  const [agentCount, setAgentCount] = useState("3");
  const [isRunning, setIsRunning] = useState(false);

  const handleRunWorkflow = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 3000);
  };

  const handleExportWorkflow = () => {
    const workflowData = {
      name: workflowName,
      trigger: triggerType,
      agents: agentCount,
      created: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(workflowData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${workflowName.replace(/\s+/g, "-").toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="pt-32 pb-20 bg-tecorb-dark-bg text-white min-h-screen">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <Button
              variant="ghost"
              className="text-tecorb-purple hover:text-tecorb-purple/80"
              onClick={() => route.push("/projects")}
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
            </Button>

            <Button
              variant="outline"
              className="border-tecorb-purple text-tecorb-purple hover:bg-tecorb-purple/10"
              onClick={() => route.push("/enhanced-ai-flow-builder")}
            >
              Open flow builder <Network className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left Column - Workflow Configuration (3/5 width) */}
            <div className="lg:col-span-3">
              <div className="mb-8">
                <h1 className="text-4xl font-bold mb-4">Multi-Agent UI Tool</h1>
                <h2 className="text-2xl text-tecorb-purple mb-6">
                  Visual No-Code Workflow Builder
                </h2>
                <p className="text-zinc-300 mb-6">
                  Create intelligent automation workflows by connecting AI
                  agents and modules through our visual drag-and-drop interface.
                  Build complex business logic without writing a single line of
                  code.
                </p>
              </div>

              {/* Interactive Workflow Builder */}
              <Card className="mb-8 bg-white/10 backdrop-blur-sm border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-tecorb-purple flex items-center justify-between">
                    <div className="flex items-center">
                      <Workflow className="mr-2 h-5 w-5" />
                      Interactive Workflow Canvas
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-tecorb-purple text-tecorb-purple hover:bg-tecorb-purple/10"
                        onClick={handleExportWorkflow}
                      >
                        <Download className="mr-1 h-3 w-3" />
                        Export
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-green-500 text-green-400 hover:bg-green-500/10"
                      >
                        <Upload className="mr-1 h-3 w-3" />
                        Import
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <WorkflowBuilder />
                  <div className="mt-4 text-sm text-zinc-400">
                    💡 <strong>Try it:</strong> Drag nodes to reposition them,
                    connect nodes by dragging from connection points, and use
                    controls to zoom/pan
                  </div>
                </CardContent>
              </Card>

              {/* Workflow Configuration */}
              <Card className="mb-8 bg-white/10 backdrop-blur-sm border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-tecorb-purple flex items-center">
                    <Settings className="mr-2 h-5 w-5" />
                    Workflow Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="workflowName" className="text-white">
                      Workflow Name
                    </Label>
                    <Input
                      id="workflowName"
                      value={workflowName}
                      onChange={(e) => setWorkflowName(e.target.value)}
                      className="mt-2 bg-zinc-800 border-zinc-600 text-white"
                    />
                  </div>

                  <div>
                    <Label htmlFor="triggerType" className="text-white">
                      Trigger Type
                    </Label>
                    <Select value={triggerType} onValueChange={setTriggerType}>
                      <SelectTrigger className="mt-2 bg-zinc-800 border-zinc-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-800 border-zinc-600">
                        <SelectItem value="webhook">Webhook Trigger</SelectItem>
                        <SelectItem value="schedule">
                          Schedule Trigger
                        </SelectItem>
                        <SelectItem value="email">Email Trigger</SelectItem>
                        <SelectItem value="api">API Event</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="agentCount" className="text-white">
                      Number of Agents
                    </Label>
                    <Select value={agentCount} onValueChange={setAgentCount}>
                      <SelectTrigger className="mt-2 bg-zinc-800 border-zinc-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-800 border-zinc-600">
                        <SelectItem value="1">1 Agent</SelectItem>
                        <SelectItem value="2">2 Agents</SelectItem>
                        <SelectItem value="3">3 Agents</SelectItem>
                        <SelectItem value="5">5 Agents</SelectItem>
                        <SelectItem value="10">10+ Agents</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    onClick={handleRunWorkflow}
                    disabled={isRunning}
                    className="w-full bg-tecorb-purple hover:bg-tecorb-deep-purple"
                  >
                    {isRunning ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" />
                        Running Workflow...
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-4 w-4" />
                        Run Workflow
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Workflow Results */}
              {isRunning && (
                <Card className="bg-white/10 backdrop-blur-sm border-zinc-700">
                  <CardHeader>
                    <CardTitle className="text-green-400 flex items-center">
                      <CheckCircle className="mr-2 h-5 w-5" />
                      Workflow Execution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                        <span className="text-zinc-300">
                          Trigger activated: {triggerType} event received
                        </span>
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-3 animate-pulse"></div>
                        <span className="text-zinc-300">
                          Processing through {agentCount} agents...
                        </span>
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="w-3 h-3 bg-purple-500 rounded-full mr-3 animate-pulse"></div>
                        <span className="text-zinc-300">
                          Executing workflow actions...
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right Column - Key Features and Agent Details (2/5 width) */}
            <div className="lg:col-span-2">
              <Card className="mb-6 bg-white/10 backdrop-blur-sm border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-tecorb-purple">
                    Main Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-l-4 border-tecorb-purple pl-4">
                    <h4 className="font-semibold text-white mb-2">
                      Visual No-Code Workflow Builder
                    </h4>
                    <p className="text-sm text-zinc-300">
                      Users create workflows by dragging and connecting agents
                      and modules. The system auto-generates a JSON schema
                      representing the entire automation logic.
                    </p>
                  </div>

                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-white mb-2">
                      Plug-and-Play Agent/Module System
                    </h4>
                    <p className="text-sm text-zinc-300">
                      Each component is independently deployable, API-first, and
                      configurable. Agents make decisions; modules execute
                      tasks. You can swap or reuse them across flows.
                    </p>
                  </div>

                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-semibold text-white mb-2">
                      Real-Time Triggers and API Events
                    </h4>
                    <p className="text-sm text-zinc-300">
                      Supports webhook-based, time-based, or external API
                      triggers. This allows flows to start instantly when
                      something happens (e.g., a new email or form submission).
                    </p>
                  </div>

                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-white mb-2">
                      AI/LLM Integration via LangChain
                    </h4>
                    <p className="text-sm text-zinc-300">
                      Intelligent agents use pre-trained LLMs like LLaMA 3.2
                      through LangChain for interpreting language, generating
                      replies, or extracting insights from text.
                    </p>
                  </div>

                  <div className="border-l-4 border-yellow-500 pl-4">
                    <h4 className="font-semibold text-white mb-2">
                      Context Management via MCP
                    </h4>
                    <p className="text-sm text-zinc-300">
                      Model Context Protocol ensures that each module/agent is
                      aware of the current state, past inputs, and shared memory
                      to maintain logical consistency throughout the workflow.
                    </p>
                  </div>

                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-semibold text-white mb-2">
                      Scalable Backend via Temporal
                    </h4>
                    <p className="text-sm text-zinc-300">
                      Temporal provides orchestration, allowing workflows to
                      handle delays, retries, conditional paths, parallel
                      branches, and timeouts efficiently.
                    </p>
                  </div>

                  <div className="border-l-4 border-indigo-500 pl-4">
                    <h4 className="font-semibold text-white mb-2">
                      Exportable and Shareable JSON Workflows
                    </h4>
                    <p className="text-sm text-zinc-300">
                      Workflows can be exported as JSON and re-imported or
                      shared across systems. This allows portability and reuse
                      without touching backend logic.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Available Agents */}
              <Card className="mb-6 bg-white/10 backdrop-blur-sm border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-tecorb-purple">
                    Available Agents
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                    <h5 className="font-medium text-blue-300 mb-1">
                      🤖 NLP Intent Analyzer
                    </h5>
                    <p className="text-xs text-zinc-400">
                      Analyzes text input, extracts intents and entities
                    </p>
                  </div>
                  <div className="p-3 bg-green-500/20 border border-green-500/30 rounded-lg">
                    <h5 className="font-medium text-green-300 mb-1">
                      👤 Lead Qualification Agent
                    </h5>
                    <p className="text-xs text-zinc-400">
                      Scores and qualifies prospects automatically
                    </p>
                  </div>
                  <div className="p-3 bg-purple-500/20 border border-purple-500/30 rounded-lg">
                    <h5 className="font-medium text-purple-300 mb-1">
                      📅 Content Scheduler Agent
                    </h5>
                    <p className="text-xs text-zinc-400">
                      Manages automated content publishing
                    </p>
                  </div>
                  <div className="p-3 bg-orange-500/20 border border-orange-500/30 rounded-lg">
                    <h5 className="font-medium text-orange-300 mb-1">
                      🎯 Platform Selector Agent
                    </h5>
                    <p className="text-xs text-zinc-400">
                      Chooses optimal platforms for content
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* System Metrics */}
              <Card className="bg-white/10 backdrop-blur-sm border-zinc-700">
                <CardHeader>
                  <CardTitle className="text-tecorb-purple">
                    System Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-zinc-800/50 rounded-lg">
                      <div className="text-2xl font-bold text-tecorb-purple">
                        500+
                      </div>
                      <div className="text-sm text-zinc-400">
                        Workflow Templates
                      </div>
                    </div>
                    <div className="text-center p-4 bg-zinc-800/50 rounded-lg">
                      <div className="text-2xl font-bold text-green-400">
                        99.9%
                      </div>
                      <div className="text-sm text-zinc-400">Uptime</div>
                    </div>
                    <div className="text-center p-4 bg-zinc-800/50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-400">
                        10M+
                      </div>
                      <div className="text-sm text-zinc-400">
                        Executions/Month
                      </div>
                    </div>
                    <div className="text-center p-4 bg-zinc-800/50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-400">
                        50+
                      </div>
                      <div className="text-sm text-zinc-400">
                        Pre-built Agents
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MultiAgentUIToolProjectPage;
