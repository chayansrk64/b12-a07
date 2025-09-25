import React, { use } from 'react';
import Ticket from '../Ticket/Ticket';

const Tickets = ({ticketPromise}) => {

    const tickets = use(ticketPromise);
    console.log(tickets);

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {
                tickets.map(ticket => <Ticket ticket={ticket}></Ticket>)
            }
        </div>
    );
};

export default Tickets;