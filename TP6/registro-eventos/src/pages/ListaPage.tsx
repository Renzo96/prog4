import { useState } from 'react';
import { Link } from 'react-router-dom';
import Filtros, { type FiltroState } from '../components/Filtros';
import ParticipanteCard from '../components/ParticipanteCard';
import { useParticipantes } from '../context/ParticipantesContext';

const FILTROS_INICIALES: FiltroState = {
  nombre: '',
  pais: 'Todos',
  nivel: 'Todos',
  modalidad: 'Todos',
};

export default function ListaPage() {
  const { participantes, resetear } = useParticipantes();
  const [filtros, setFiltros] = useState<FiltroState>(FILTROS_INICIALES);

  const resetearDatos = () => {
    if (window.confirm('¿Estás seguro de que querés eliminar todos los participantes? Esta acción no se puede deshacer.')) {
      resetear();
      setFiltros(FILTROS_INICIALES);
    }
  };

  const limpiarFiltros = () => {
    setFiltros(FILTROS_INICIALES);
  };

  const hayFiltrosActivos =
    filtros.nombre !== '' ||
    filtros.pais !== 'Todos' ||
    filtros.nivel !== 'Todos' ||
    filtros.modalidad !== 'Todos';

  const participantesFiltrados = participantes.filter(p => {
    if (filtros.nombre && !p.nombre.toLowerCase().includes(filtros.nombre.toLowerCase())) return false;
    if (filtros.pais !== 'Todos' && p.pais !== filtros.pais) return false;
    if (filtros.nivel !== 'Todos' && p.nivel !== filtros.nivel) return false;
    if (filtros.modalidad !== 'Todos' && p.modalidad !== filtros.modalidad) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-blue-700">Participantes</h1>
            <p className="text-gray-600 mt-1">
              Mostrando{' '}
              <span className="font-semibold text-blue-600">{participantesFiltrados.length}</span> de{' '}
              <span className="font-semibold">{participantes.length}</span> registrados
            </p>
          </div>
          <Link
            to="/nuevo"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded transition-colors"
          >
            + Nuevo participante
          </Link>
        </div>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-gray-700 border-b pb-1">Filtros de búsqueda</h2>
          <Filtros filtros={filtros} onChange={setFiltros} />
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-gray-700 border-b pb-1">
            Lista de participantes
            <span className="ml-2 text-sm font-normal text-gray-400">
              ({participantesFiltrados.length} resultado{participantesFiltrados.length !== 1 ? 's' : ''})
            </span>
          </h2>

          {participantesFiltrados.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No hay participantes registrados.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {participantesFiltrados.map(p => (
                <ParticipanteCard key={p.id} participante={p} />
              ))}
            </div>
          )}

          <div className="flex justify-end gap-2 mt-4 flex-wrap">
            {hayFiltrosActivos && (
              <button
                onClick={limpiarFiltros}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
              >
                Limpiar filtros
              </button>
            )}
            {participantes.length > 0 && (
              <button
                onClick={resetearDatos}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
              >
                Eliminar todos
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
