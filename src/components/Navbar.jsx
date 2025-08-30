import { useState } from "react";
import { Menu, X } from "lucide-react"; // Iconos para el menú

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-white text-2xl font-bold">OptiSalud</h1>

        {/* Botón Hamburguesa (solo visible en móviles) */}
        <button
          className="text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Links en pantallas grandes */}
        <ul className="hidden md:flex space-x-6 text-white font-medium">
          <li><a href="#" className="hover:text-gray-200">Inicio</a></li>
          <li><a href="#" className="hover:text-gray-200">Servicios</a></li>
          <li><a href="#" className="hover:text-gray-200">Nosotros</a></li>
          <li><a href="#" className="hover:text-gray-200">Contacto</a></li>
        </ul>
      </div>

      {/* Menú desplegable en móviles */}
      {isOpen && (
        <ul className="md:hidden mt-4 space-y-4 text-center text-white font-medium">
          <li><a href="#" className="block hover:text-gray-200">Inicio</a></li>
          <li><a href="#" className="block hover:text-gray-200">Servicios</a></li>
          <li><a href="#" className="block hover:text-gray-200">Nosotros</a></li>
          <li><a href="#" className="block hover:text-gray-200">Contacto</a></li>
        </ul>
      )}
    </nav>
  );
}
