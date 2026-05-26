import React from 'react'
import { NavLink } from 'react-router-dom'

export default function NavBar(){
  return (
    <header className="bg-slate-950 border-b border-slate-800 sticky top-0 z-20">
      <div className="container mx-auto flex flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <NavLink to="/" className="text-2xl font-bold tracking-tight text-white hover:text-cyan-300">Davi Grah</NavLink>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-cyan-300 font-semibold' : 'hover:text-white'}>Home</NavLink>
          <NavLink to="/projetos" className={({isActive}) => isActive ? 'text-cyan-300 font-semibold' : 'hover:text-white'}>Projetos</NavLink>
          <NavLink to="/contato" className={({isActive}) => isActive ? 'text-cyan-300 font-semibold' : 'hover:text-white'}>Contato</NavLink>
        </nav>
      </div>
    </header>
  )
}
