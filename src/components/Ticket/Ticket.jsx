import React from 'react';

const Ticket = ({ticket, handleTickets}) => {

    
   

    return (
        <div onClick={() => handleTickets(ticket)}  className='p-4 bg-white rounded shadow'>
            <div className='flex justify-between items-center'>
                <h3 className='text-2xl font-semibold'>{ticket.title}</h3>
                <div className={`flex items-center gap-2 ${ticket.status === "Open" ? " bg-green-200" : ticket.status === "In-Progress" ? "bg-yellow-200" : ""} px-3 py-1 rounded-3xl`}>
                    <span className={`w-[20px] h-[20px] rounded-full  ${ticket.status === "Open" ? " bg-green-500" : ticket.status === "In-Progress" ? "bg-yellow-500" : ""}`}></span>
                    <p className={` ${ticket.status === "Open" ? " text-green-700" : ticket.status === "In-Progress" ? "text-yellow-700" : ""}`}>{ticket.status}</p>
                </div>
            </div>
            <p className='text-[#627382] py-3'>{ticket.description}</p>
            <div className='flex justify-between items-center'>
                <div className='flex gap-3'>
                    <span>{ticket.id}</span>
                    <p className={`${ticket.priority === "HIGH PRIORITY" ? "text-red-500" : ticket.priority === "MEDIUM PRIORITY" ? "text-yellow-500" : "text-green-500"} font-medium`}>{ticket.priority}</p>
                </div>
                <div className='flex gap-3'>
                    <p>{ticket.customer}</p>
                    <span>{ticket.date}</span>
                </div>
            </div>
        </div>
    );
};

export default Ticket;