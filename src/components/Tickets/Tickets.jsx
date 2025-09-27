import React, { use, useState } from 'react';
import Ticket from '../Ticket/Ticket';

const Tickets = ({ticketPromise, handleTickets, tickets}) => {
    
    // const tickets = use(ticketPromise);
    // console.log(tickets);
    

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {
                tickets.map(ticket => <Ticket ticket={ticket} handleTickets={handleTickets}></Ticket>)
            }
        </div>
    );
};

export default Tickets;