export interface FiltroState {
  nombre: string;
  pais: string;
  nivel: string;
  modalidad: string;
}

interface Props {
  filtros: FiltroState;
  onChange: (filtros: FiltroState) => void;
}

const PAISES = ['Todos', 'Argentina', 'Chile', 'Uruguay', 'México', 'España'];
const MODALIDADES = ['Todos', 'Presencial', 'Virtual', 'Híbrido'];
const NIVELES = ['Todos', 'Principiante', 'Intermedio', 'Avanzado'];

export default function Filtros({ filtros, onChange }: Props) {
  const update = (key: keyof FiltroState, value: string) =>
    onChange({ ...filtros, [key]: value });

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-white shadow rounded-lg">
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Buscar por nombre</label>
        <input
          type="text"
          value={filtros.nombre}
          onChange={e => update('nombre', e.target.value)}
          placeholder="Nombre..."
          className="border border-gray-300 p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Pais</label>
        <select
          value={filtros.pais}
          onChange={e => update('pais', e.target.value)}
          className="border border-gray-300 p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {PAISES.map(p => <option key={p}>{p}</option>)}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Nivel</label>
        <select
          value={filtros.nivel}
          onChange={e => update('nivel', e.target.value)}
          className="border border-gray-300 p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {NIVELES.map(n => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Modalidad</label>
        <select
          value={filtros.modalidad}
          onChange={e => update('modalidad', e.target.value)}
          className="border border-gray-300 p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {MODALIDADES.map(m => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
