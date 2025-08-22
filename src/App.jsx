import React from 'react'
import Navbar from './components/Navbar.jsx'

export default function App() {
  return (
    <div>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-purple-700 font-serif">
          Bienvenido 
        </h1>
       <p className="mt-4 text-lg text-purple-900 sm:max-w-xl">
  Bienvenido  ✨  
  Aca encontraras esta barra de navegación para que puedas desplazarte de una manera sencilla entre las secciones de manera facil :3
 </p>
      </main>
    </div>
  )
}
