import { useState } from 'react';
import type { Participante } from '../models/participante';
import FormRegistro from '../components/Formulario';
import Filtros, { type FiltroState } from '../components/Filtros';
import ListaParticipantes from '../components/ListaParticipantes';

const FILTROS_INICIALES: FiltroState = {
  nombre: '',
  pais: 'Todos',
  nivel: 'Todos',
  modalidad: 'Todos',
};

export default function RegistroPage() {
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [filtros, setFiltros] = useState<FiltroState>(FILTROS_INICIALES);

  const agregarParticipante = (p: Participante) => {
    setParticipantes(prev => [...prev, p]);
  };

  const eliminarParticipante = (id: number) => {
    setParticipantes(prev => prev.filter(p => p.id !== id));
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
            Total registrados: 
            <span className="ml-1 font-semibold">{participantes.length}</span>
        </p>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-gray-700 border-b pb-1">
            Formulario de inscripción
          </h2>
          <FormRegistro onAgregar={agregarParticipante} />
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
          <ListaParticipantes participantes={participantesFiltrados} onEliminar={eliminarParticipante} />
        </section>
      </div>
    </div>
  );
}
