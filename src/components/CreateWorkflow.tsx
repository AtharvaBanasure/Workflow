import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { TriggerSheet } from './TriggerSheet';

// const initialNodes = [
//   { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Node 1' } },
//   { id: 'n2', position: { x: 0, y: 100 }, data: { label: 'Node 2' } },
// ];
// const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }];

export type NodeType = "trigger" | "action";
export type NodeKind = "price-trigger" | "time-trigger" | "hyperliquid" | "backpack" | "lighter";

interface Node {
  data: {
    type: NodeType,
    kind: NodeKind
    metadata: NodeMetadata,
    label: string
  },
  id: string,
  position: {
    x: number,
    y: number,
  },
}

export type NodeMetadata = any;

interface Edge {
  id: string,
  source: string,
  target: string,
}

export default function App() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  const onNodesChange = useCallback(
    (changes: any) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: any) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params: any) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      {!nodes.length && <TriggerSheet onSelect={(kind, metadata) => {
        alert("hello")
        setNodes([...nodes,{
          id: Math.random().toString(),
          data: {
            type: "trigger",
            kind: kind,
            metadata: metadata,
            label: kind
          },
          position: { x: 0, y: 0 }
        }])
      }} />}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      />
    </div>
  );
}