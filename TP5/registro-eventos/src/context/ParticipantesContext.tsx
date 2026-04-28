import { createContext, useReducer, useContext, useEffect, useState } from "react";
import type { Participante } from "../models/participante";
import { participantesReducer } from "../reducers/participantesReducer";

interface ContextType {
  participantes: Participante[];
  participanteEditando: Participante | null;
  agregar: (participante: Participante) => void;
  eliminar: (id: string) => void;
  resetear: () => void;
  editar: (participante: Participante) => void;
  seleccionarParaEditar: (participante: Participante | null) => void;
}

const ParticipantesContext = createContext<ContextType | null>(null);

export function ParticipantesProvider({ children }: { children: React.ReactNode }) {
  const [participantes, dispatch] = useReducer(participantesReducer, []);
  const [participanteEditando, setParticipanteEditando] = useState<Participante | null>(null);

  useEffect(() => {
    fetch("http://localhost:3001/participantes")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "GET_PARTICIPANTES", payload: data }));
  }, []);

  const agregar = (participante: Participante) => {
    fetch("http://localhost:3001/participantes", {
      method: "POST",
      body: JSON.stringify(participante),
      headers: { "Content-Type": "application/json" },
    }).then(() => dispatch({ type: "AGREGAR", payload: participante }));
  };

  const eliminar = (id: string) => {
    fetch(`http://localhost:3001/participantes/${id}`, {
      method: "DELETE",
    }).then(() => dispatch({ type: "ELIMINAR", payload: id }));
  };

  const resetear = () => {
    Promise.all(
      participantes.map((p) =>
        fetch(`http://localhost:3001/participantes/${p.id}`, { method: "DELETE" })
      )
    ).then(() => dispatch({ type: "RESET", payload: [] }));
  };

  const editar = (participante: Participante) => {
    fetch(`http://localhost:3001/participantes/${participante.id}`, {
      method: "PUT",
      body: JSON.stringify(participante),
      headers: { "Content-Type": "application/json" },
    }).then(() => {
      dispatch({ type: "EDITAR", payload: participante });
      setParticipanteEditando(null);
    });
  };

  const seleccionarParaEditar = (participante: Participante | null) => {
    setParticipanteEditando(participante);
  };

  return (
    <ParticipantesContext.Provider
      value={{ participantes, participanteEditando, agregar, eliminar, resetear, editar, seleccionarParaEditar }}
    >
      {children}
    </ParticipantesContext.Provider>
  );
}

export function useParticipantes() {
  const context = useContext(ParticipantesContext);
  if (!context) throw new Error("useParticipantes debe usarse dentro de un ParticipantesProvider");
  return context;
}
    

