import React from 'react';

const TaskStatus = ({task, compleButton}) => {
    return (
        <div>
             {
                task.length === 0 ? "Select a ticket to add to Task List" :
                
                task.map(t => <div className='bg-white my-3 p-2 rounded'>

                    <h3 className='text-xl my-2'>{t.title}</h3>
                    <button onClick={()=> compleButton(t)} className='bg-green-500 text-white cursor-pointer w-full p-2 rounded my-2'>Completed</button>

                </div>)
             }
        </div>
    );
};

export default TaskStatus;