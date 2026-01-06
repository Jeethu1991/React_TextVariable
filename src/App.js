import React from 'react';
import ReactFlow, { Background, Controls } from 'reactflow';
import 'reactflow/dist/style.css';
import InputNode from './nodes/InputNode';
import TextNode from './nodes/TextNode';
import OutputNode from './nodes/OutputNode';

const nodeTypes = {
  input: InputNode,
  text: TextNode,
  output: OutputNode,
};

const nodes = [
  { id: '1', type: 'input', position: { x: 0, y: 150}, data:{},},
  { id: '2', type: 'text', position: { x: 270, y: 150}, data:{},},
  { id: '3', type: 'output', position: { x: 510, y: 150}, data:{},},
];

const edges = [];

function App() {
  return (

    <div style={{width:'100vw', height:'100vh'}}>
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView>
        <Background/>
        <Controls />
      </ReactFlow>
    </div>    
  );
}

export default App;
