import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useParticipantes } from '../context/ParticipantesContext';
import Formulario from '../components/Formulario';

export default function EditarPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { participantes, seleccionarParaEditar } = useParticipantes();

  useEffect(() => {
    const participante = participantes.find(p => p.id === id);
    if (participante) {
      seleccionarParaEditar(participante);
    } else {
      // El id no existe, volver al inicio
      navigate('/');
    }

    // Al desmontar la página limpiamos la selección
    return () => {
      seleccionarParaEditar(null);
    };
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 p-8 px-4">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-blue-700">Editar Participante</h1>
        <Formulario onSuccess={() => navigate('/')} />
      </div>
    </div>
  );
}
