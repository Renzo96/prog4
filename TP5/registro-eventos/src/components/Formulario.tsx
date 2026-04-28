import { useState, useEffect } from 'react';
import { Participante } from '../models/participante';

const PAISES = ['Argentina', 'Chile', 'Uruguay', 'México', 'España'];
const TECNOLOGIAS = ['React', 'Node', 'Python', 'TypeScript', 'Vue', 'Angular'];

interface Props {
  onAgregar: (participante: Participante) => void;
  onEditar?: (participante: Participante) => void;
  participanteEditando?: Participante | null;
}

export default function Formulario({ onAgregar, onEditar, participanteEditando }: Props) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [edad, setEdad] = useState('');
  const [pais, setPais] = useState('Argentina');
  const [modalidad, setModalidad] = useState<'Presencial' | 'Virtual' | 'Híbrido'>('Presencial');
  const [tecnologias, setTecnologias] = useState<string[]>([]);
  const [nivel, setNivel] = useState<'Principiante' | 'Intermedio' | 'Avanzado'>('Principiante');
  const [aceptaTerminos, setAceptaTerminos] = useState(false);

  useEffect(() => {
    if (participanteEditando) {
      setNombre(participanteEditando.nombre);
      setEmail(participanteEditando.email);
      setEdad(String(participanteEditando.edad));
      setPais(participanteEditando.pais);
      setModalidad(participanteEditando.modalidad);
      setTecnologias(participanteEditando.tecnologias);
      setNivel(participanteEditando.nivel);
      setAceptaTerminos(participanteEditando.aceptaTerminos);
    }
  }, [participanteEditando]);

  const toggleTecnologia = (tech: string) => {
    setTecnologias(prev =>
      prev.includes(tech) ? prev.filter(t => t !== tech) : [...prev, tech]
    );
  };

  const resetForm = () => {
    setNombre('');
    setEmail('');
    setEdad('');
    setPais('Argentina');
    setModalidad('Presencial');
    setTecnologias([]);
    setNivel('Principiante');
    setAceptaTerminos(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aceptaTerminos) {
      alert('Debes aceptar los términos y condiciones para registrarte.');
      return;
    }

    if (participanteEditando && onEditar) {
      const actualizado = new Participante(
        nombre, email, Number(edad), pais, modalidad, tecnologias, nivel, aceptaTerminos
      );
      // Preservamos el id original
      actualizado.id = participanteEditando.id;
      onEditar(actualizado);
    } else {
      onAgregar(new Participante(nombre, email, Number(edad), pais, modalidad, tecnologias, nivel, aceptaTerminos));
    }
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-white shadow rounded-lg">
      <div className="flex flex-col gap-1">
        <label className="font-medium text-gray-700">Nombre</label>
        <input
          type="text"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          required
          className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Juan Perez"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-gray-700">Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="juan@mail.com"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-gray-700">Edad</label>
        <input
          type="number"
          value={edad}
          onChange={e => setEdad(e.target.value)}
          required
          min="1"
          className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="25"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-medium text-gray-700">Pais</label>
        <select
          value={pais}
          onChange={e => setPais(e.target.value)}
          className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {PAISES.map(p => <option key={p}>{p}</option>)}
        </select>
      </div>

      <div className="flex flex-col gap-1 md:col-span-2">
        <label className="font-medium text-gray-700">Modalidad de asistencia</label>
        <div className="flex gap-4 mt-1">
          {(['Presencial', 'Virtual', 'Híbrido'] as const).map(m => (
            <label key={m} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="modalidad"
                value={m}
                checked={modalidad === m}
                onChange={() => setModalidad(m)}
              />
              {m}
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1 md:col-span-2">
        <label className="font-medium text-gray-700">Tecnologias conocidas</label>
        <div className="grid grid-cols-2 md:grid-cols-3">
          {TECNOLOGIAS.map(tech => (
            <label key={tech} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={tecnologias.includes(tech)}
                onChange={() => toggleTecnologia(tech)}
              />
              {tech}
            </label>
          ))}
        </div>
      </div>



      <div className="flex flex-col gap-1">
        <label className="font-medium text-gray-700">Nivel de experiencia</label>
        <select
          value={nivel}
          onChange={e => setNivel(e.target.value as typeof nivel)}
          className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {(['Principiante', 'Intermedio', 'Avanzado'] as const).map(n => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>


      <div className="flex items-center gap-2 md:col-span-2">
        <input
          type="checkbox"
          id="terminos"
          checked={aceptaTerminos}
          onChange={e => setAceptaTerminos(e.target.checked)}
        />
        <label htmlFor="terminos" className="cursor-pointer text-gray-700">
          Acepto los términos y condiciones del evento
        </label>
      </div>

      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={!aceptaTerminos}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          {participanteEditando ? 'Actualizar participante' : 'Registrar participante'}
        </button>
      </div>
    </form>
  );
}
