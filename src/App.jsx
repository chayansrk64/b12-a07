
import { Suspense, useEffect, useState } from 'react'
import './App.css'
import Banner from './components/Banner/Banner'
import Container from './components/Container'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import Tickets from './components/Tickets/Tickets'
import { toast, ToastContainer } from 'react-toastify'
import TaskStatus from './TaskStatus/TaskStatus'
import ResolveList from './components/ResolveList/ResolveList'

// const fetchTickets = async() => {
//    const res = await fetch('/tickets.json')
//    return res.json()
// }


// const ticketPromise = fetchTickets();


function App() {

  const [task, setTask] = useState([]);
  const [resolved, setResolved] = useState([]);
  const [tickets, setTickets] = useState([]);


  useEffect(()=> {
    fetch('./tickets.json')
    .then(res => res.json())
    .then(data => setTickets(data))
  }, [])


  

  const handleTickets = (ticket) => {
      toast('Ticket Added To the Task')
      const newTask = [...task, ticket]
      setTask(newTask)
  }

  const compleButton = (el) => {
      toast('Task Completed')
      const removeFromTask = task.filter(t => t.id !==el.id)
      setTask(removeFromTask)
      const resolveList = [...resolved, el];
      setResolved(resolveList);

    setTickets(prev => prev.filter(t => t.id !== el.id))
      

  }



  
  
  
  return (
    <div className='bg-[#f5f5f5]'>
     
        <Navbar></Navbar>
        <Banner task={task} resolved={resolved}></Banner>

        <Container>
          <div className='tickets-container grid grid-cols-1 md:grid-cols-12 gap-4  my-10'>

          <div className=' col-span-12 md:col-span-9'>
            <div className='text-2xl font-semibold'>Customer Tickets</div>
            <div>
               {/* <Suspense fallback={<p>Tickets Are Loading...</p>}>
                  <Tickets ticketPromise={ticketPromise} handleTickets={handleTickets}></Tickets>
               </Suspense> */}
               {
                 tickets.length === 0 ? "<p> Tickets are loading... </p>" : <Tickets tickets={tickets} handleTickets={handleTickets}></Tickets>
               }
            </div>
          </div>

          <div className=' col-span-12 md:col-span-3 '>
            {/* task status */}
             <div className='p-4 md:p-0'>
              <h3 className='text-2xl font-semibold'>Task Status</h3>
              <TaskStatus task={task} compleButton={compleButton}></TaskStatus>
             </div>

              {/* resolved list */}
              <div className='p-4 md:p-0'>
                <h3 className='text-2xl font-semibold'>Resolved List</h3>
                <ResolveList resolved={resolved}></ResolveList>
              </div>
          </div>

        </div>
        </Container>

        <Footer></Footer>
     <ToastContainer></ToastContainer>
    </div>
  )
}

export default App
