
import React, { useCallback } from 'react';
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
    id: 'trigger-1',
    type: 'input',
    position: { x: 50, y: 50 },
    data: { 
      label: '📧 Gmail Trigger',
      description: 'Monitors incoming emails'
    },
    style: {
      background: '#7c3aed',
      color: 'white',
      border: '2px solid #5b21b6',
      borderRadius: '8px',
      width: 180,
    }
  },
  {
    id: 'agent-1',
    position: { x: 300, y: 50 },
    data: { 
      label: '🤖 NLP Intent Analyzer',
      description: 'Analyzes email content'
    },
    style: {
      background: '#2563eb',
      color: 'white',
      border: '2px solid #1d4ed8',
      borderRadius: '8px',
      width: 180,
    }
  },
  {
    id: 'agent-2',
    position: { x: 550, y: 50 },
    data: { 
      label: '👤 Lead Qualification',
      description: 'Scores lead potential'
    },
    style: {
      background: '#059669',
      color: 'white',
      border: '2px solid #047857',
      borderRadius: '8px',
      width: 180,
    }
  },
  {
    id: 'module-1',
    position: { x: 300, y: 200 },
    data: { 
      label: '💬 Slack Notification',
      description: 'Sends team alerts'
    },
    style: {
      background: '#dc2626',
      color: 'white',
      border: '2px solid #b91c1c',
      borderRadius: '8px',
      width: 180,
    }
  },
  {
    id: 'module-2',
    type: 'output',
    position: { x: 550, y: 200 },
    data: { 
      label: '📊 CRM Sync',
      description: 'Updates customer data'
    },
    style: {
      background: '#7c2d12',
      color: 'white',
      border: '2px solid #92400e',
      borderRadius: '8px',
      width: 180,
    }
  }
];

const initialEdges: Edge[] = [
  { 
    id: 'e1-2', 
    source: 'trigger-1', 
    target: 'agent-1',
    type: 'smoothstep',
    style: { stroke: '#7c3aed', strokeWidth: 2 }
  },
  { 
    id: 'e2-3', 
    source: 'agent-1', 
    target: 'agent-2',
    type: 'smoothstep',
    style: { stroke: '#2563eb', strokeWidth: 2 }
  },
  { 
    id: 'e2-4', 
    source: 'agent-1', 
    target: 'module-1',
    type: 'smoothstep',
    style: { stroke: '#059669', strokeWidth: 2 }
  },
  { 
    id: 'e3-5', 
    source: 'agent-2', 
    target: 'module-2',
    type: 'smoothstep',
    style: { stroke: '#dc2626', strokeWidth: 2 }
  }
];

const WorkflowBuilder = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-96 w-full border border-zinc-700 rounded-lg overflow-hidden bg-zinc-900">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        style={{ backgroundColor: '#18181b' }}
        nodesDraggable={true}
        nodesConnectable={true}
        elementsSelectable={true}
      >
        <Controls className="bg-zinc-800 border-zinc-600" />
        <MiniMap 
          className="bg-zinc-800 border-zinc-600" 
          nodeColor="#7c3aed"
          nodeStrokeWidth={2}
        />
        <Background color="#374151" />
      </ReactFlow>
    </div>
  );
};

export default WorkflowBuilder;
