import React from 'react';

const ResolveList = ({resolved}) => {
    return (
        <div className='my-3'>
            {
                resolved.length === 0 ? "No Resolved Task Yet" : resolved.map(resolve => <h3 className='text-xl bg-[#e0e7ff] p-4 rounded my-3'>{resolve.title}</h3>)
            }
        </div>
    );
};

export default ResolveList;