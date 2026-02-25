import { Cliente } from "./Cliente";
import { Responsable } from "./Responsable";
import { Veterinaria } from "./Veterinaria";

export class Mascota{
    idMascota !: number;
    nombre !: String;
    raza !: String;
    edad !: number;
    razonCita !: String;
    clienteId !: Cliente;
    responsableId !: Responsable;
    veterinariaId !: Veterinaria;
}