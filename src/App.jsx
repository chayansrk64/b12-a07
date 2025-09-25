
import { Suspense } from 'react'
import './App.css'
import Banner from './components/Banner/Banner'
import Container from './components/Container'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import Tickets from './components/Tickets/Tickets'

const fetchTickets = async() => {
   const res = await fetch('/tickets.json')
   return res.json()
}



function App() {

  const ticketPromise = fetchTickets();
  
  
  return (
    <div className='bg-[#f5f5f5]'>
     
        <Navbar></Navbar>
        <Banner></Banner>

        <Container>
          <div className='tickets-container grid grid-cols-1 md:grid-cols-12 gap-4 border-2 border-fuchsia-600'>

          <div className='border-2 col-span-12 md:col-span-9 border-green-500'>
            <div className='text-2xl font-semibold'>Customer Tickets</div>
            <div>
               <Suspense fallback={<p>Tickets Are Loading...</p>}>
                  <Tickets ticketPromise={ticketPromise}></Tickets>
               </Suspense>
            </div>
          </div>

          <div className='border-2 col-span-12 md:col-span-3 border-orange-500'>
            Task Status 
          </div>

        </div>
        </Container>

        <Footer></Footer>

    </div>
  )
}

export default App
