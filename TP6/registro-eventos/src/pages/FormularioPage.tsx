import { useNavigate } from 'react-router-dom';
import Formulario from '../components/Formulario';

export default function FormularioPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-8 px-4">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-blue-700">Nuevo Participante</h1>
        <Formulario onSuccess={() => navigate('/')} />
      </div>
    </div>
  );
}
