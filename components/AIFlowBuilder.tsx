import React, { useCallback, useState } from "react";
import {
  ReactFlow,
  addEdge,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Connection,
  Edge,
  Node,
  Panel,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Button } from "components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import {
  Save,
  Download,
  Upload,
  Play,
  Settings,
  HelpCircle,
  Plus,
} from "lucide-react";

const initialNodes: Node[] = [
  {
    id: "system-1",
    type: "default",
    position: { x: 100, y: 100 },
    data: {
      label: "System Prompt",
      description: "Defines AI behavior & personality",
    },
    style: {
      background: "#8B5CF6",
      color: "white",
      border: "2px solid #7C3AED",
      borderRadius: "8px",
      width: 180,
      fontSize: "12px",
      padding: "10px",
    },
  },
  {
    id: "input-1",
    type: "default",
    position: { x: 400, y: 250 },
    data: {
      label: "User Input",
      description: "Process user messages",
    },
    style: {
      background: "#3B82F6",
      color: "white",
      border: "2px solid #2563EB",
      borderRadius: "8px",
      width: 180,
      fontSize: "12px",
      padding: "10px",
    },
  },
  {
    id: "response-1",
    position: { x: 200, y: 400 },
    data: {
      label: "AI Response",
      description: "Generate AI reply",
    },
    style: {
      background: "#10B981",
      color: "white",
      border: "2px solid #059669",
      borderRadius: "8px",
      width: 180,
      fontSize: "12px",
      padding: "10px",
    },
  },
  {
    id: "system-2",
    position: { x: 400, y: 550 },
    data: {
      label: "System Prompt",
      description: "Sets AI personality and behavior",
    },
    style: {
      background: "#8B5CF6",
      color: "white",
      border: "2px solid #7C3AED",
      borderRadius: "8px",
      width: 180,
      fontSize: "12px",
      padding: "10px",
    },
  },
  {
    id: "input-2",
    position: { x: 650, y: 450 },
    data: {
      label: "User Input",
      description: "Processes user message",
    },
    style: {
      background: "#3B82F6",
      color: "white",
      border: "2px solid #2563EB",
      borderRadius: "8px",
      width: 180,
      fontSize: "12px",
      padding: "10px",
    },
  },
];

const initialEdges: Edge[] = [
  {
    id: "e1-2",
    source: "system-1",
    target: "input-1",
    type: "smoothstep",
    style: { stroke: "#8B5CF6", strokeWidth: 2 },
  },
  {
    id: "e2-3",
    source: "input-1",
    target: "response-1",
    type: "smoothstep",
    style: { stroke: "#3B82F6", strokeWidth: 2 },
  },
  {
    id: "e3-4",
    source: "response-1",
    target: "system-2",
    type: "smoothstep",
    style: { stroke: "#10B981", strokeWidth: 2 },
  },
  {
    id: "e4-5",
    source: "system-2",
    target: "input-2",
    type: "smoothstep",
    style: { stroke: "#8B5CF6", strokeWidth: 2 },
  },
  {
    id: "e1-3",
    source: "input-1",
    target: "input-2",
    type: "smoothstep",
    style: { stroke: "#3B82F6", strokeWidth: 2 },
  },
];

const nodeTypes = [
  {
    id: "system",
    name: "System Prompt",
    description: "Sets AI personality and behavior",
    color: "#8B5CF6",
  },
  {
    id: "input",
    name: "User Input",
    description: "Processes user message",
    color: "#3B82F6",
  },
  {
    id: "response",
    name: "AI Response",
    description: "Generates AI reply",
    color: "#10B981",
  },
  {
    id: "action",
    name: "Action",
    description: "Performs a specific task",
    color: "#F59E0B",
  },
  {
    id: "api",
    name: "API Call",
    description: "Connect to external services",
    color: "#EF4444",
  },
  {
    id: "config",
    name: "Configuration",
    description: "Adjust model parameters",
    color: "#6B7280",
  },
];

const templates = [
  { id: "blank", name: "Blank Flow", description: "Start from scratch" },
  {
    id: "creative",
    name: "Creative Write",
    description: "Content generation flow",
  },
  {
    id: "assistant",
    name: "Code Assistant",
    description: "Programming helper",
  },
  {
    id: "analyst",
    name: "Data Analyst",
    description: "Data processing workflow",
  },
];

const AIFlowBuilder = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  const handleRunFlow = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 3000);
  };

  const handleSaveFlow = () => {
    const flowData = { nodes, edges, timestamp: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(flowData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-flow.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-screen w-full bg-gray-900 flex">
      {/* Left Sidebar */}
      <div className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-700">
          <h1 className="text-white text-lg font-semibold">AI Flow Builder</h1>
          <p className="text-gray-400 text-sm mt-1">
            Drag nodes to create your custom AI thinking flow
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-700">
          <button className="flex-1 px-4 py-2 text-sm text-white bg-gray-700">
            Lab
          </button>
          <button className="flex-1 px-4 py-2 text-sm text-gray-400">
            Test
          </button>
        </div>

        {/* Getting Started */}
        <div className="p-4 border-b border-gray-700">
          <h3 className="text-white text-sm font-medium mb-3 flex items-center">
            <HelpCircle className="w-4 h-4 mr-2" />
            Getting Started
          </h3>
          <div className="space-y-2">
            {templates.map((template) => (
              <div
                key={template.id}
                className="p-3 bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors"
              >
                <div className="text-white text-sm font-medium">
                  {template.name}
                </div>
                <div className="text-gray-400 text-xs mt-1">
                  {template.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Node Types */}
        <div className="p-4 flex-1">
          <h3 className="text-white text-sm font-medium mb-3 flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Node Types
          </h3>
          <div className="space-y-2">
            {nodeTypes.map((nodeType) => (
              <div
                key={nodeType.id}
                className="p-3 bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors group"
              >
                <div className="flex items-center">
                  <div
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: nodeType.color }}
                  ></div>
                  <div>
                    <div className="text-white text-sm font-medium">
                      {nodeType.name}
                    </div>
                    <div className="text-gray-400 text-xs mt-1">
                      {nodeType.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Canvas */}
      <div className="flex-1 flex flex-col">
        {/* Top Toolbar */}
        <div className="h-12 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-white"
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-white"
              onClick={handleSaveFlow}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-white"
            >
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-white"
            >
              <HelpCircle className="w-4 h-4 mr-2" />
              Help
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-white"
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button
              onClick={handleRunFlow}
              disabled={isRunning}
              className="bg-purple-600 hover:bg-purple-700 text-white"
              size="sm"
            >
              <Play className="w-4 h-4 mr-2" />
              {isRunning ? "Running..." : "Run Flow"}
            </Button>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            fitView
            style={{ backgroundColor: "#1F2937" }}
            nodesDraggable={true}
            nodesConnectable={true}
            elementsSelectable={true}
          >
            <Controls className="bg-gray-800 border-gray-600" />
            <MiniMap
              className="bg-gray-800 border-gray-600"
              nodeColor="#8B5CF6"
              nodeStrokeWidth={2}
              style={{ backgroundColor: "#374151" }}
            />
            <Background color="#4B5563" />
          </ReactFlow>

          {/* Canvas Toolbar */}
          <Panel position="top-left" className="m-4">
            <div className="bg-gray-800 border border-gray-600 rounded-lg p-2 flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-300 hover:text-white"
                onClick={handleSaveFlow}
              >
                <Save className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-300 hover:text-white"
                onClick={handleSaveFlow}
              >
                <Download className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-300 hover:text-white"
              >
                <Upload className="w-4 h-4" />
              </Button>
            </div>
          </Panel>
        </div>
      </div>

      {/* Right Properties Panel */}
      <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <h2 className="text-white text-lg font-semibold">Properties</h2>
          <p className="text-gray-400 text-sm mt-1">
            Configure the selected node
          </p>
        </div>

        <div className="flex-1 p-4">
          {selectedNode ? (
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader>
                <CardTitle className="text-white text-sm">
                  {String(selectedNode.data?.label || "Node")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-gray-300 text-sm block mb-2">
                    Description
                  </label>
                  <input
                    type="text"
                    value={String(selectedNode.data?.description || "")}
                    className="w-full bg-gray-600 border border-gray-500 rounded px-3 py-2 text-white text-sm"
                    placeholder="Node description..."
                  />
                </div>
                <div>
                  <label className="text-gray-300 text-sm block mb-2">
                    Configuration
                  </label>
                  <textarea
                    className="w-full bg-gray-600 border border-gray-500 rounded px-3 py-2 text-white text-sm h-24"
                    placeholder="JSON configuration..."
                  />
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="text-center text-gray-400 mt-20">
              <div className="text-lg font-medium mb-2">No node selected</div>
              <div className="text-sm">
                Click on a node in the canvas to edit its properties
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIFlowBuilder;
