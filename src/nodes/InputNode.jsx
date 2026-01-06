import BaseNode from './BaseNode';

export default function InputNode(){
    return (
        <BaseNode title='Input' inputs={[]} outputs={['out']}>
            <p>Start of Pipeline</p>
        </BaseNode>
    );
}