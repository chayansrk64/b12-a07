import React from 'react';
import vector1 from '../../assets/vector1.png';
import vector2 from '../../assets/vector2.png';
 
import Container from '../Container';

const Banner = ({task, resolved}) => {
    return (
        // <Container>
        //     <div className='flex items-center justify-between gap-6 text-white my-10'>
                
        //     <div className='w-1/2 bg-gradient-to-r from-[#632ee3] to-[#9f62f2] flex flex-col items-center justify-center h-[205px] rounded-2xl'>
        //         <h2 className='text-2xl'>In-progress</h2>
        //         <span className='text-6xl font-bold'>{task.length}</span>
        //     </div> 

        //     <div className='w-1/2 bg-gradient-to-r from-[#54CF68] to-[#00827A] flex flex-col items-center justify-center h-[205px] rounded-2xl'>
        //         <h2 className='text-2xl'>Resolved</h2>
        //         <span className='text-6xl font-bold'>{resolved.length}</span>
        //     </div>
     
        //     </div>
        // </Container>


        <Container>
            <div className='flex flex-col md:flex-row items-center justify-between gap-6 text-white my-10 p-4 md:p-0'> 
                
            <div className='relative w-full md:w-1/2 bg-gradient-to-r from-[#632ee3] to-[#9f62f2] flex flex-col items-center justify-center h-[250px] rounded-2xl'>
                <img className='absolute left-0' src={vector1} alt="" />
                <img className='absolute right-0' src={vector2} alt="" />
                <h2 className='text-2xl'>In-progress</h2>
                <span className='text-6xl font-bold'>{task.length}</span>
            </div> 

            <div className='relative w-full md:w-1/2 bg-gradient-to-r from-[#54CF68] to-[#00827A] flex flex-col items-center justify-center h-[250px] rounded-2xl'>
                <img className='absolute left-0' src={vector1} alt="" />
                <img className='absolute right-0' src={vector2} alt="" />
                <h2 className='text-2xl'>Resolved</h2>
                <span className='text-6xl font-bold'>{resolved.length}</span>
            </div>
     
            </div>
        </Container>
    );
};

export default Banner;