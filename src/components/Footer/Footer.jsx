import React from 'react';
import x from '../../assets/x.png'
import ins from '../../assets/in.png'
import fb from '../../assets/fb.png'
import mail from '../../assets/mail.png'

const Footer = () => {
    return (
        <div className='bg-black'>
    <footer className="gird grid-cols-1 md:grid-cols-6 justify-between items-center footer sm:footer-horizontal  text-white max-w-[1440px] mx-auto py-10 p-4 ">
  
  <nav className='col-span-2 pe-16'>
    <h6 className="footer-title">CS — Ticket System</h6>
    <a className="link link-hover">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
    </a>
  </nav>
  <nav>
    <h6 className="footer-title">Company</h6>
    <a className="link link-hover">About us</a>
    <a className="link link-hover">Contact</a>
    <a className="link link-hover">Jobs</a>
    <a className="link link-hover">Press kit</a>
  </nav>
  <nav>
    <h6 className="footer-title">Legal</h6>
    <a className="link link-hover">Terms of use</a>
    <a className="link link-hover">Privacy policy</a>
    <a className="link link-hover">Cookie policy</a>
  </nav>
  <nav>
    <h6 className="footer-title">Legal</h6>
    <a className="link link-hover">Terms of use</a>
    <a className="link link-hover">Privacy policy</a>
    <a className="link link-hover">Cookie policy</a>
  </nav>
  <nav>
    <h6 className="footer-title">Legal</h6>
    <a className="link link-hover flex gap-2"><img src={x} alt="" /> @CS — Ticket System</a>
    <a className="link link-hover flex gap-2"><img src={ins} alt="" /> @CS — Ticket System</a>
    <a className="link link-hover flex gap-2"><img src={fb} alt="" /> @CS — Ticket System</a>
    <a className="link link-hover flex gap-2"><img src={mail} alt="" /> @CS — Ticket System</a>
     
  </nav>
</footer>
  <div className='text-white text-center border-t-2 border-gray-500 max-w-[1440px] mx-auto py-4'>
     <p>© 2025 CS — Ticket System. All rights reserved.</p>
  </div>
 
        </div>
    );
};

export default Footer;