
import React, {useState, useRef, useEffect} from 'react';
import BaseNode from './BaseNode';

export default function TextNode(){
    const [text, setText] = useState('');
    const [variables, setVariables] = useState([]);
    const textareaRef = useRef(null);

    useEffect(() => {
        if(textareaRef.current){
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [text]);

    useEffect(() => {
    const regex = /\{\{\s*([^}]+)\s*\}\}/g;
    const matches = [...text.matchAll(regex)];

    const vars = [
        ...new Set(
        matches.map(m => m[1].trim())
        )
    ];

    setVariables(vars);
    }, [text]);


    return (
        <BaseNode title='Text' inputs={variables} outputs={['out']}>
            <textarea
                ref={textareaRef}
                placeholder='Enter text...'
                value={text}
                onChange={(e) => setText(e.target.value)} 
                style={{
                    width:'100%',
                    resize: 'none',
                    minHeight: '60px',}}/>
        </BaseNode>
    );
}