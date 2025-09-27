import React from 'react';
 
import Container from '../Container';

const Banner = ({task, resolved}) => {
    return (
        <Container>
            <div className='flex items-center justify-between gap-6 text-white my-10'>
                
            <div className='w-1/2 bg-gradient-to-r from-[#632ee3] to-[#9f62f2] flex flex-col items-center justify-center h-[205px] rounded-2xl'>
                <h2 className='text-2xl'>In-progress</h2>
                <span className='text-6xl font-bold'>{task.length}</span>
            </div> 

            <div className='w-1/2 bg-gradient-to-r from-[#54CF68] to-[#00827A] flex flex-col items-center justify-center h-[205px] rounded-2xl'>
                <h2 className='text-2xl'>Resolved</h2>
                <span className='text-6xl font-bold'>{resolved.length}</span>
            </div>
     
            </div>
        </Container>
    );
};

export default Banner;