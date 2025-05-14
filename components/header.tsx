import React from 'react';
import Logo from "./logo";
import NavBar from "./navbar";


export default function Header() {
  return (
    <header className='flex flex-row justify-between items-center p-4'>
      <Logo />
      <NavBar/>
    </header>
  )
}
