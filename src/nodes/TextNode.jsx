import {useReactFlow } from 'reactflow';
import BaseNode from './BaseNode';

export default function TextNode({ id, data }) {
    const { setNodes } = useReactFlow();

    const onChange = (e) => {
        const value = e.target.value;

        setNodes((nodes) => 
             nodes.map((node) => {
              if(node.id === 'text'){
                return { ...node, data: { ...node.data, value }};
              }
              if(node.id === 'output'){
                return { ...node, data: { ...node.data, value} };
              }

              return node;
             })
            );};

    return (
        <BaseNode title='Text' inputs={['in']} outputs={['out']}>
            <div className='noderag'>
                <textarea 
                    placeholder='Enter text...'
                    value={data.value || ''}
                    onChange={onChange}  
                    style={{
                        width:'100%',
                        resize: 'none',
                        minHeight: '60px',}}/>
            </div>
        </BaseNode>
    );    
};
