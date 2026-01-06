import BaseNode from './BaseNode';

export default function OutputNode(){
    return (
        <BaseNode title='Output' inputs={['in']} outputs={[]}>
            <p>Final Result</p>
        </BaseNode>
    );
}