import React from 'react';
import {Handle, Position} from 'reactflow';
import './nodestyles.css';

export default function BaseNode({
    
    title,
    inputs = [],
    outputs = [],
    children,
}) {
    const HEADER_HEIGHT = 44;
    return (
        
        <div className='node'>
            <div className='node-header'>{title}</div>

            <div className='node-body'>{children}</div>

            {inputs.map((input, index) => (
                <Handle key={input} type='target' position={Position.Left} id={input} style={{top: `calc(${HEADER_HEIGHT}px + ${((index + 1) / (inputs.length + 1)) * 50}%)`}} />
            ))}

            {outputs.map((output, index) => (
                <Handle key={output} type='source' position={Position.Right} id={output} style={{top: `calc(${HEADER_HEIGHT}px + ${((index + 1) / (outputs.length + 1)) * 50}%)`}} />
            ))}
        </div>
    );
}