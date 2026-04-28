import type { Participante } from '../models/participante';

interface Props {
  participante: Participante;
  onEliminar?: (id: string) => void;
  onEditar?: (participante: Participante) => void;
}

const nivelColor: Record<string, string> = {
  Principiante: 'bg-green-100 text-green-800',
  Intermedio: 'bg-yellow-100 text-yellow-800',
  Avanzado: 'bg-red-100 text-red-800',
};

export default function ParticipanteCard({ participante, onEliminar, onEditar }: Props) {
  const { nombre, email, edad, pais, modalidad, tecnologias, nivel } = participante;

  return (
    <div className="bg-white shadow rounded-lg p-4 flex flex-col gap-2 border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800 text-lg">{nombre}</h3>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${nivelColor[nivel]}`}>
          {nivel}
        </span>
      </div>
      <p className="text-sm text-gray-500">{email}</p>
      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
        <span>Pais: {pais}</span>
        <span>Edad: {edad} años</span>
        <span>Modalidad: {modalidad}</span>
      </div>
      {tecnologias.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {tecnologias.map(t => (
            <span key={t} className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">
              {t}
            </span>
          ))}
        </div>
      )}
      {onEliminar && (
        <button
          onClick={() => onEliminar(participante.id)}
          className="mt-2 text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition-colors self-start"
        >
          Eliminar
        </button>
      )}
      {onEditar && (
        <button
          onClick={() => onEditar(participante)}
          className="mt-2 text-xs bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded transition-colors self-start"
        >
          Editar
        </button>
      )}
    </div>
  );
}
