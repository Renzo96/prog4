import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const linkBase = 'block px-4 py-2 rounded transition-colors font-medium';
  const linkActivo = `${linkBase} bg-blue-700 text-white`;
  const linkInactivo = `${linkBase} text-blue-100 hover:bg-blue-700 hover:text-white`;

  const getClassName = ({ isActive }: { isActive: boolean }) =>
    isActive ? linkActivo : linkInactivo;

  return (
    <nav className="bg-blue-600 text-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo / marca */}
        <Link to="/" className="text-lg font-bold tracking-wide hover:opacity-90 transition-opacity">
          🎫 Registro de Eventos
        </Link>

        {/* Links — visible en md+ */}
        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/" end className={getClassName}>
            Participantes
          </NavLink>
          <NavLink to="/nuevo" className={getClassName}>
            Nuevo participante
          </NavLink>
        </div>

        {/* Botón burger — visible en mobile */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1 rounded focus:outline-none focus:ring-2 focus:ring-white"
          onClick={() => setMenuAbierto(prev => !prev)}
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
        >
          {/* Las 3 líneas del burger se transforman en una X cuando está abierto */}
          <span
            className={`block w-6 h-0.5 bg-white transition-transform duration-200 ${
              menuAbierto ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-opacity duration-200 ${
              menuAbierto ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-transform duration-200 ${
              menuAbierto ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {/* Menú desplegable mobile */}
      {menuAbierto && (
        <div className="md:hidden px-4 pb-3 flex flex-col gap-1 border-t border-blue-500">
          <NavLink
            to="/"
            end
            className={getClassName}
            onClick={() => setMenuAbierto(false)}
          >
            Participantes
          </NavLink>
          <NavLink
            to="/nuevo"
            className={getClassName}
            onClick={() => setMenuAbierto(false)}
          >
            Nuevo participante
          </NavLink>
        </div>
      )}
    </nav>
  );
}
