import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div class="navbar bg-base-100 shadow-sm">
  <div class="navbar-start">
    <div class="dropdown">
      <a href='#' tabindex="0" role="button" class=" lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </a>
      <ul
        tabindex="0"
        class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
      <li><Link to='/blog'>Blog</Link></li>
      <li><Link to="/project">Project</Link></li>
      <li><Link to="/contact">Contact</Link></li>
      </ul>
    </div>
    <Link to="/" class="text-xl">daisyUI</Link>
  </div>
  <div class="navbar-center hidden lg:flex">
    <ul class="menu menu-horizontal px-1">
      <li><Link to="/">Home</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to='/blog'>Blog</Link></li>
      <li><Link to="/project">Project</Link></li>
      <li><Link to="/contact">Contact</Link></li>
    </ul>
  </div>
  <div class="navbar-end">
    <a class="btn">Button</a>
  </div>
</div>
  )
}

export default Navbar