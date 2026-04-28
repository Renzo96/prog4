import { useState } from 'react';
import Formulario from './components/Formulario';
import Filtros, { type FiltroState } from './components/Filtros';
import ParticipanteCard from './components/ParticipanteCard';
import { useParticipantes } from './context/ParticipantesContext';

const FILTROS_INICIALES: FiltroState = {
  nombre: '',
  pais: 'Todos',
  nivel: 'Todos',
  modalidad: 'Todos',
};

export default function Home() {
  const { participantes, participanteEditando, agregar, eliminar, resetear, editar, seleccionarParaEditar } = useParticipantes();
  const [filtros, setFiltros] = useState<FiltroState>(FILTROS_INICIALES);

  const resetearDatos = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar todos los participantes? Esta acción no se puede deshacer.')) {
      resetear();
      setFiltros(FILTROS_INICIALES);
    }
  };

  const limpiarFiltros = () => {
    setFiltros(FILTROS_INICIALES);
  };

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
        <h1 className="text-3xl font-bold text-center text-blue-700">
          Registro de Participantes
        </h1>

        <p className="text-center text-gray-600">
          Mostrando{' '}
          <span className="font-semibold text-blue-600">{participantesFiltrados.length}</span> de{' '}
          <span className="font-semibold">{participantes.length}</span> participantes registrados.
        </p>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-gray-700 border-b pb-1">
            {participanteEditando ? '✏️ Editando participante' : 'Formulario de inscripción'}
          </h2>
          <Formulario
            onAgregar={agregar}
            onEditar={editar}
            participanteEditando={participanteEditando}
          />
          {participanteEditando && (
            <button
              onClick={() => seleccionarParaEditar(null)}
              className="text-sm text-gray-500 underline self-start"
            >
              Cancelar edición
            </button>
          )}
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-gray-700 border-b pb-1">
            Filtros de búsqueda
          </h2>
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
                <ParticipanteCard
                  key={p.id}
                  participante={p}
                  onEliminar={eliminar}
                  onEditar={seleccionarParaEditar}
                />
              ))}
            </div>
          )}
          {participantes.length > 0 && (
            <div className="flex justify-end mt-4">
              <button
                onClick={resetearDatos}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
              >
                Eliminar todos los participantes
              </button>
            </div>
          )}
          {(filtros.nombre || filtros.pais !== 'Todos' || filtros.nivel !== 'Todos' || filtros.modalidad !== 'Todos') && (
            <div className="flex justify-end mt-2">
              <button
                onClick={limpiarFiltros}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
