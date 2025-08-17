import React from 'react'
import { NavLink } from 'react-router'


const Navbar = () => {
    const navLinks = [
      {icon:'Gmail',link:'https://workspace.google.com/intl/en-US/gmail/'},
      {icon:'images',link:'https://www.google.com/imghp?hl=en&ogbl'},
      {icon:<i className="fa-solid fa-flask"></i> ,link:'https://labs.google.com/search?source=hp&authuser=0'},
      {icon:<i className="fa-solid fa-bars"></i>,link:''},        
      {icon:<i className="fa-solid fa-user"></i>,link:'https://accounts.google.com/v3/signin/identifier?continue=https%3A%2F%2Fwww.google.com%2Fimghp%3Fhl%3Den%26ogbl&ec=GAZAAg&hl=en&ifkv=AdBytiPfIJI58NKv3PFe61VnPl2Br9PzF4uBiKLKZL55tqgKRhnHFHNjBDY5QrNZv18412haKzuiOQ&passive=true&flowName=GlifWebSignIn&flowEntry=ServiceLogin&dsh=S1695146590%3A1755446161774006'},        
    ]
  return (
    <nav className='flex justify-end gap-1 w-full px-0 sm:px-2 md:px-4 py-4'>
        {
            navLinks.map((link,index)=>(
              <NavLink key={index} to={link.link} className='tracking-tighter text-gray-700 rounded lg:text-md md:text-sm text-xs  cursor-pointer hover:bg-gray-100 py-1 px-3'>
                {link.icon}
              </NavLink>
            ))
        }
    </nav>
  )
}

export default Navbar