import React, { useEffect, useRef, useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const btnRef = useRef(null)

  // Cerrar al hacer click 
  useEffect(() => {
    function onClickOutside(e) {
      if (!open) return
      if (
        menuRef.current && !menuRef.current.contains(e.target) &&
        btnRef.current && !btnRef.current.contains(e.target)
      ) {
        setOpen(false)
      }
    }
    function onEsc(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onEsc)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800/80 bg-neutral-950/80 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60">
      <nav className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#" className="inline-flex items-center gap-2 font-semibold text-white">
            
            <span>Holaa</span>
          </a>

          {/* Links desktop */}
          <div className="hidden md:flex items-center gap-6">
            <a className="text-neutral-300 hover:text-white transition" href="#inicio">Inicio</a>
            <a className="text-neutral-300 hover:text-white transition" href="#servicios">Servicios</a>
            <a className="text-neutral-300 hover:text-white transition" href="#precios">Precios</a>
            <a className="text-neutral-300 hover:text-white transition" href="#contacto">Contacto</a>
            <a className="ml-2 rounded-xl border border-white/10 px-3 py-1.5 hover:bg-white/5 transition" href="#demo">Empezar</a>
          </div>

          {/* Botón hamburguesa (mobile) */}
          <button
            ref={btnRef}
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen(v => !v)}
            className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/10 p-2 hover:bg-white/5 active:scale-[0.98] transition"
          >
            {open ? (
              // Icono cerrar
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
              </svg>
            ) : (
              // Icono hamburguesa
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </div>

        {/* Menú mobile */}
        <div
          id="mobile-menu"
          ref={menuRef}
          className={`md:hidden overflow-hidden will-change-[height] transition-[height,opacity] duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
          style={{ height: open ? 'auto' : 0 }}
        >
          <div className="mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-neutral-900/60 p-2">
            <a onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-neutral-200 hover:bg-white/5" href="#inicio">Inicio</a>
            <a onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-neutral-200 hover:bg-white/5" href="#servicios">Servicios</a>
            <a onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-neutral-200 hover:bg-white/5" href="#precios">Precios</a>
            <a onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-neutral-200 hover:bg-white/5" href="#contacto">Contacto</a>
            <a onClick={() => setOpen(false)} className="mt-1 rounded-xl border border-white/10 px-3 py-2 text-center hover:bg-white/5" href="#demo">Empezar</a>
          </div>
        </div>
      </nav>
    </header>
  )
}
