import { v4 as uuidv4 } from "uuid";


export class Participante {
  id: string;
  nombre: string;
  email: string;
  edad: number;
  pais: string;
  modalidad: "Presencial" | "Virtual" | "Híbrido";
  tecnologias: string[];
  nivel: "Principiante" | "Intermedio" | "Avanzado";
  aceptaTerminos: boolean;

  constructor(
    nombre: string,
    email: string,
    edad: number,
    pais: string,
    modalidad: "Presencial" | "Virtual" | "Híbrido",
    tecnologias: string[],
    nivel: "Principiante" | "Intermedio" | "Avanzado",
    aceptaTerminos: boolean
  ) {
    this.id = uuidv4();
    this.nombre = nombre;
    this.email = email;
    this.edad = edad;
    this.pais = pais;
    this.modalidad = modalidad;
    this.tecnologias = tecnologias;
    this.nivel = nivel;
    this.aceptaTerminos = aceptaTerminos;
  }
}