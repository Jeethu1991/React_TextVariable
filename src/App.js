import React, {useState} from 'react';
import ReactFlow, { applyNodeChanges, applyEdgeChanges } from 'reactflow';
import 'reactflow/dist/style.css';
import InputNode from './nodes/InputNode';
import TextNode from './nodes/TextNode';
import OutputNode from './nodes/OutputNode';
import ResultNode from './nodes/ResultNode';

//Pipeline Layout: Input -> Text -> Output

const nodeTypes = {
  input: InputNode,
  text: TextNode,
  output: OutputNode,
  result: ResultNode,
};

export default function App() {

  const [nodes, setNodes] = useState([
    { id: 'input', type: 'input', position: { x: 0, y: 100 }, data: { label: 'Start of Pipeline' }, },
    { id: 'text', type: 'text', position: { x: 250, y: 100 }, data: { value: '' }, },
    { id: 'output', type: 'output', position: { x: 550, y: 100 }, data: {}, },
  ]);

  const [edges, setEdges] = useState([
    { id: 'e1-2', source: 'input', sourceHandle: 'out', target: 'text', targetHandle: 'in', animated: true },
    { id: 'e2-3', source: 'text', sourceHandle: 'out', target: 'output', targetHandle: 'in', animated: true },
  ]);

  return (

    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow nodes={nodes} edges={edges} 
      nodeTypes={nodeTypes} 
      onNodesChange={(changes) => setNodes((nds) => applyNodeChanges(changes, nds))}
      onEdgesChange={(changes) => setEdges((eds) => applyEdgeChanges(changes, eds))} 
      nodesDraggable={false} fitView />
    </div>
  );
}
