
import React, { useCallback, useState } from 'react';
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
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const initialNodes: Node[] = [
  {
    id: 'gmail-trigger',
    type: 'input',
    position: { x: 100, y: 100 },
    data: { 
      label: '📧 Gmail Trigger',
      description: 'Monitors incoming emails with filters'
    },
    style: {
      background: '#7c3aed',
      color: 'white',
      border: '2px solid #5b21b6',
      borderRadius: '8px',
      width: 200,
      fontSize: '14px',
      padding: '12px'
    }
  },
  {
    id: 'nlp-analyzer',
    position: { x: 400, y: 100 },
    data: { 
      label: '🤖 NLP Intent Analyzer',
      description: 'Analyzes email content using LLaMA 3.2'
    },
    style: {
      background: '#2563eb',
      color: 'white',
      border: '2px solid #1d4ed8',
      borderRadius: '8px',
      width: 200,
      fontSize: '14px',
      padding: '12px'
    }
  },
  {
    id: 'lead-qualifier',
    position: { x: 700, y: 100 },
    data: { 
      label: '👤 Lead Qualification',
      description: 'Scores lead potential with ML'
    },
    style: {
      background: '#059669',
      color: 'white',
      border: '2px solid #047857',
      borderRadius: '8px',
      width: 200,
      fontSize: '14px',
      padding: '12px'
    }
  },
  {
    id: 'slack-notification',
    position: { x: 250, y: 300 },
    data: { 
      label: '💬 Slack Notification',
      description: 'Sends team alerts with templates'
    },
    style: {
      background: '#dc2626',
      color: 'white',
      border: '2px solid #b91c1c',
      borderRadius: '8px',
      width: 200,
      fontSize: '14px',
      padding: '12px'
    }
  },
  {
    id: 'crm-sync',
    position: { x: 550, y: 300 },
    data: { 
      label: '📊 CRM Sync',
      description: 'Updates customer data in HubSpot/Zoho'
    },
    style: {
      background: '#7c2d12',
      color: 'white',
      border: '2px solid #92400e',
      borderRadius: '8px',
      width: 200,
      fontSize: '14px',
      padding: '12px'
    }
  },
  {
    id: 'auto-reply',
    type: 'output',
    position: { x: 850, y: 300 },
    data: { 
      label: '✉️ Auto Reply Generator',
      description: 'LLM-powered email responses'
    },
    style: {
      background: '#9333ea',
      color: 'white',
      border: '2px solid #7c3aed',
      borderRadius: '8px',
      width: 200,
      fontSize: '14px',
      padding: '12px'
    }
  }
];

const initialEdges: Edge[] = [
  { 
    id: 'e1-2', 
    source: 'gmail-trigger', 
    target: 'nlp-analyzer',
    type: 'smoothstep',
    style: { stroke: '#7c3aed', strokeWidth: 3 },
    animated: true
  },
  { 
    id: 'e2-3', 
    source: 'nlp-analyzer', 
    target: 'lead-qualifier',
    type: 'smoothstep',
    style: { stroke: '#2563eb', strokeWidth: 3 }
  },
  { 
    id: 'e2-4', 
    source: 'nlp-analyzer', 
    target: 'slack-notification',
    type: 'smoothstep',
    style: { stroke: '#059669', strokeWidth: 3 }
  },
  { 
    id: 'e3-5', 
    source: 'lead-qualifier', 
    target: 'crm-sync',
    type: 'smoothstep',
    style: { stroke: '#dc2626', strokeWidth: 3 }
  },
  { 
    id: 'e3-6', 
    source: 'lead-qualifier', 
    target: 'auto-reply',
    type: 'smoothstep',
    style: { stroke: '#7c2d12', strokeWidth: 3 },
    animated: true
  }
];

const SimpleAIFlowBuilder = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-screen w-full bg-gray-900">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        style={{ backgroundColor: '#1F2937' }}
        nodesDraggable={true}
        nodesConnectable={true}
        elementsSelectable={true}
      >
        <Controls className="bg-gray-800 border-gray-600" />
        <MiniMap 
          className="bg-gray-800 border-gray-600" 
          nodeColor="#8B5CF6"
          nodeStrokeWidth={2}
          style={{ backgroundColor: '#374151' }}
        />
        <Background color="#4B5563" />
      </ReactFlow>
    </div>
  );
};

export default SimpleAIFlowBuilder;
