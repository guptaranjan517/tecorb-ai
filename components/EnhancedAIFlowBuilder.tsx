"use client";
import React, { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ReactFlow,
  addEdge,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Connection,
  useReactFlow,
  MarkerType,
  Node,
  Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import "./custom-flow-styles.css";
import { Button } from "components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "components/ui/card";
import { Input } from "components/ui/input";
import { Label } from "components/ui/label";
import {
  Plus,
  Save,
  Download,
  Upload,
  Play,
  Settings,
  HelpCircle,
  ArrowLeft,
  X,
} from "lucide-react";

import axios from "axios";
import { toast, Toaster } from "sonner";
import RenderNodeForm from "./RenderNodeForm";
import CustomNode from "./CustomNode";
import { envConfig } from "config/envConfig";

interface NodeDataContext {
  query?: string;
  subject?: string;
  body?: string;
  to_email?: string;
  meta?: {
    sheet_url?: string;
    doc_id?: string;
  };
}

const initialNodes: Node[] = [
  {
    id: "1",
    type: "default",
    data: { label: "Start", description: "This is the starting point" },
    position: { x: 250, y: 5 },
    // style: {
    //   background: "#6366f1",
    //   color: "white",
    //   border: "2px solid #4f46e5",
    //   borderRadius: "8px",
    // },
  },
];

const initialEdges: Edge[] = [];

const nodeTypes = [
  {
    id: "retriever",
    name: "Retriever",
    description: "AI-powered information",
  },
  {
    id: "main",
    name: "LLM AI",
    description: "Language model for tasks",
  },
  {
    id: "email",
    name: "Email",
    description: "Automated email communication",
  },
  {
    id: "summary",
    name: "Summarize",
    description: "Text summarization tool",
  },
  {
    id: "google_sheets",
    name: "Google Sheet",
    description: "Spreadsheet data management",
  },
  {
    id: "google_docs",
    name: "Google Doc",
    description: "Document creation & editing",
  },
  {
    id: "create_kb",
    name: "Knowledge Base",
    description: "Create and manage knowledge",
  },
];

const nodeTypesForFlow = {
  default: CustomNode,
};

const EnhancedAIFlowBuilder = () => {
  const router = useRouter();
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [nodeName, setNodeName] = useState<string>("");
  const [nodeDescription, setNodeDescription] = useState<string>("");
  const [nodeColor, setNodeColor] = useState<string>("#ffffff");
  const [showSidebar, setShowSidebar] = useState(true);
  const { getNodes } = useReactFlow();

  const onConnect = useCallback(
    (params: Connection) =>
      setEdges((eds) =>
        addEdge({ ...params, markerEnd: { type: MarkerType.ArrowClosed } }, eds)
      ),
    [setEdges]
  );

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
    setSelectedNodeId(node.id);
    setNodeName(node.data.label as string);
    setNodeDescription(node.data.description as string);
    setNodeColor((node.data.color as string) || "#ffffff");
  }, []);

  const handleNodeChange = (field: string, value: string, isMeta: boolean) => {
    if (!selectedNodeId) return;

    let updatedNode: Node | null = null;

    setNodes((nds) =>
      nds.map((n) => {
        if (n.id === selectedNodeId) {
          const nodeToUpdate = { ...n };
          const currentContext: NodeDataContext =
            nodeToUpdate.data.context || {};

          if (isMeta) {
            nodeToUpdate.data = {
              ...nodeToUpdate.data,
              context: {
                ...currentContext,
                meta: {
                  ...(currentContext.meta || {}),
                  [field]: value,
                },
              },
            };
          } else {
            nodeToUpdate.data = {
              ...nodeToUpdate.data,
              context: {
                ...currentContext,
                [field]: value,
              },
            };
          }
          updatedNode = nodeToUpdate;
          return nodeToUpdate;
        }
        return n;
      })
    );

    if (updatedNode) {
      setSelectedNode(updatedNode);
    }
  };

  const handleAddNode = (type: string, label: string, description: string) => {
    const newNodeId = `node-${Date.now()}`;
    const lastNode = getNodes().slice(-1)[0];

    const context: NodeDataContext = {};
    if (type === "main") context.query = "";
    if (type === "email") {
      context.to_email = "";
      context.subject = "";
      context.body = "";
    }
    if (type === "google_sheet") context.meta = { sheet_url: "" };
    if (type === "google_doc") context.meta = { doc_id: "" };

    const newNode: Node = {
      id: newNodeId,
      type: "default",
      position: {
        x: lastNode ? lastNode.position.x + 200 : 100,
        y: lastNode ? lastNode.position.y : 100,
      },
      data: {
        id: newNodeId,
        type,
        label,
        description,
        context,
      },
      // style: {
      //   background: "#6366f1",
      //   color: "white",
      //   border: "2px solid #4f46e5",
      //   borderRadius: "8px",
      //   width: 180,
      //   fontSize: "12px",
      // },
    };
    setNodes((nds) => [...nds, newNode]);

    if (lastNode) {
      const newEdge = {
        id: `edge-${lastNode.id}-${newNodeId}`,
        source: lastNode.id,
        target: newNodeId,
        markerEnd: { type: MarkerType.ArrowClosed },
      };
      setEdges((eds) => [...eds, newEdge]);
    }
  };

  const handleSaveNode = async () => {
    if (!selectedNodeId) return;

    const nodeToSave = nodes.find((n) => n.id === selectedNodeId);
    if (!nodeToSave) return;

    const agent_id = nodeToSave.data.type;
    const url = `${envConfig.apiUrlMultiAgent}/api/v1/agent/${agent_id}`;

    const payload = {
      context: nodeToSave.data.context,
    };

    try {
      // toast.loading("Saving node data...");
      const response = await axios.post(url, payload, {
        headers: {
          "Content-Type": "application/json",
          // "User-Agent": "MyCustomAgent/1.0",
          // "ngrok-skip-browser-warning": true,
          // Authorization: `Bearer ${"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiYWRtaW4iLCJleHAiOjE3NTY5NjY4MzJ9.M9csNXFBDh5Hx-g2c0ARM9U3lxjMcSxuJIcYj4q74hg"}`,
          // "Barrier-Token":
          //   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiYWRtaW4iLCJleHAiOjE3NTY5NjY4MzJ9.M9csNXFBDh5Hx-g2c0ARM9U3lxjMcSxuJIcYj4q74hg",
        },
      });

      toast.success("Node data saved successfully!");
      console.log("Save successful:", response.data);

      if (response.data && response.data.context) {
        setNodes((nds) =>
          nds.map((n) => {
            if (n.id === selectedNodeId) {
              const updatedNode = {
                ...n,
                data: {
                  ...n.data,
                  context: {
                    ...(typeof n.data.context === "object" &&
                    n.data.context !== null
                      ? n.data.context
                      : {}),
                    ...response.data.context,
                  },
                },
              };
              setSelectedNode(updatedNode);
              return updatedNode;
            }
            return n;
          })
        );
      }
    } catch (error) {
      toast.error("Failed to save node data.");
      console.error("Error saving node data:", error);
    }
  };

  return (
    <div className="h-screen w-full flex bg-gray-900 text-white">
      {/* Top Toolbar */}
      <div className="absolute top-0 left-0 right-0 h-14 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4 z-50">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-300 hover:text-white"
            onClick={() => router.push("/projects")}
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Projects
          </Button>
          <div className="h-6 w-px bg-gray-600"></div>
          <h1 className="text-lg font-semibold">AI Flow Builder</h1>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-white"
            >
              New
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-white"
            >
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-300 hover:text-white"
          >
            <HelpCircle className="h-4 w-4 mr-1" />
            Help
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-300 hover:text-white"
          >
            <Settings className="h-4 w-4 mr-1" />
            Settings
          </Button>
          <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
            <Play className="h-4 w-4 mr-1" />
            Initialize
          </Button>
        </div>
      </div>

      {/* Left Sidebar */}
      {showSidebar && (
        <div className="w-64 bg-gray-800 border-r border-gray-700 mt-14 overflow-y-auto">
          <div className="p-4">
            {/* <div className="mb-6">
              <p className="text-sm text-gray-400 mb-4">
                Drag nodes to create your custom AI thinking flow
              </p>

              <div className="flex space-x-2 mb-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-gray-600 text-gray-300"
                >
                  Lab
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-gray-600 text-gray-300"
                >
                  Test
                </Button>
              </div>
            </div> */}

            {/* <div className="mb-6">
              <h3 className="text-sm font-medium mb-3 text-gray-300">
                Getting Started
              </h3>
              <div className="space-y-2">
                {templates.map((template, index) => (
                  <Card
                    key={index}
                    className="bg-gray-700 border-gray-600 cursor-pointer hover:bg-gray-600"
                  >
                    <CardContent className="p-3">
                      <div className="text-sm font-medium text-white">
                        {template.name}
                      </div>
                      <div className="text-xs text-gray-400">
                        {template.description}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div> */}

            <div>
              <h3 className="text-sm font-medium mb-3 text-gray-300 flex items-center">
                <Plus className="h-4 w-4 mr-1" />
                Node Types
              </h3>
              <div className="space-y-2">
                {nodeTypes.map((nodeType) => (
                  <div
                    key={nodeType.id}
                    className="p-3 bg-gray-700 border border-gray-600 rounded cursor-pointer hover:bg-gray-600"
                    onClick={() =>
                      handleAddNode(
                        nodeType.id,
                        nodeType.name,
                        nodeType.description
                      )
                    }
                  >
                    <div className="flex items-center">
                      {/* <span className="mr-2">{nodeType.icon}</span> */}
                      <div>
                        <div className="text-sm font-medium text-white">
                          {nodeType.name}
                        </div>
                        <div className="text-xs text-gray-400">
                          {nodeType.description}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Canvas */}
      <div className="flex-1 mt-14 relative">
        <Toaster position="top-center" richColors />
        <div className="absolute top-4 left-4 right-4 flex justify-center z-40">
          <div className="flex space-x-2 bg-gray-800 border border-gray-600 rounded-lg p-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-white"
            >
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-white"
            >
              <Upload className="h-4 w-4 mr-1" />
              Import
            </Button>
          </div>
        </div>

        <ReactFlow
          className="react-flow-node-overrides"
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          fitView
          style={{ backgroundColor: "#1F2937" }}
          nodesDraggable={true}
          nodeTypes={nodeTypesForFlow}
          nodesConnectable={true}
          elementsSelectable={true}
        >
          {/* <Controls className="bg-gray-800 border-gray-600" /> */}
          <MiniMap
            className="bg-gray-800 border-gray-600"
            nodeColor="#8B5CF6"
            nodeStrokeWidth={2}
            style={{ backgroundColor: "#374151" }}
          />
          <Background color="#4B5563" />
        </ReactFlow>
      </div>

      {/* Right Properties Panel */}
      {selectedNode && (
        <div className="w-80 bg-gray-800 border-l border-gray-700 mt-14 overflow-y-auto">
          <div className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Properties</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedNode(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              Configure the selected node
            </p>
            <RenderNodeForm
              node={selectedNode}
              onNodeChange={handleNodeChange}
            />
            <Button
              className="mt-4 w-full bg-purple-600 hover:bg-purple-700"
              onClick={handleSaveNode}
            >
              <Play className="h-4 w-4 mr-2" />
              Run
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedAIFlowBuilder;
