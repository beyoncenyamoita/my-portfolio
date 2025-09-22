import { useState } from 'react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <nav className="bg-white shadow-lg fixed w-full z-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between">
          <div className="flex space-x-7">
            <div>
              <a href="#" className="flex items-center py-4">
                <span className="font-semibold text-gray-800 text-lg">Beyonce Nyamoita</span>
              </a>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-3">
            <a href="#home" className="py-4 px-2 text-gray-800 hover:text-primary font-semibold">Home</a>
            <a href="#about" className="py-4 px-2 text-gray-800 hover:text-primary font-semibold">About</a>
            <a href="#education" className="py-4 px-2 text-gray-800 hover:text-primary font-semibold">Education</a>
            <a href="#skills" className="py-4 px-2 text-gray-800 hover:text-primary font-semibold">Skills</a>
            <a href="#projects" className="py-4 px-2 text-gray-800 hover:text-primary font-semibold">Projects</a>
            <a href="#contact" className="py-4 px-2 text-gray-800 hover:text-primary font-semibold">Contact</a>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="outline-none mobile-menu-button">
              <svg className="w-6 h-6 text-gray-800" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className={`${isOpen ? 'block' : 'hidden'} mobile-menu`}>
        <a href="#home" className="block py-2 px-4 text-sm hover:bg-gray-200">Home</a>
        <a href="#about" className="block py-2 px-4 text-sm hover:bg-gray-200">About</a>
        <a href="#education" className="block py-2 px-4 text-sm hover:bg-gray-200">Education</a>
        <a href="#skills" className="block py-2 px-4 text-sm hover:bg-gray-200">Skills</a>
        <a href="#projects" className="block py-2 px-4 text-sm hover:bg-gray-200">Projects</a>
        <a href="#contact" className="block py-2 px-4 text-sm hover:bg-gray-200">Contact</a>
      </div>
    </nav>
  )
}

export default Navbar