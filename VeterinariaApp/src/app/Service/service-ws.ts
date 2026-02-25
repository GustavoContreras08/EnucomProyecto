import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Cliente } from '../Entidades/Cliente';
import { Mascota } from '../Entidades/Mascota';
import { Responsable } from '../Entidades/Responsable';
import { Veterinaria } from '../Entidades/Veterinaria';

@Injectable({
  providedIn: 'root',
})
export class ServiceWS {
  
   constructor(private http : HttpClient){}

  url = "http://localhost:9000/"

  //METODOS LISTAR
  listarCliente (){
    return this.http.get<Cliente[]>(this.url + "clientes")
  }

  listarVeterinaria (){
    return this.http.get<Veterinaria []>(this.url + "vt")
  }

  listarMascotas (){
    return this.http.get<Mascota[]>(this.url + "mascotas")
  }

  listarResponsable (){
    return this.http.get<Responsable[]>(this.url + "responsables")
  }

  //METODOS GUARDAR
  
  guardarCliente(cliente: Cliente){
  return this.http.post<string>(this.url + "clientes", cliente, {responseType: "text" as "json"});
}

guardarVeterinaria(veterinaria: Veterinaria){
  return this.http.post<string>(this.url + "vt", veterinaria, {responseType: "text" as "json"});
}

guardarMascota(mascota: Mascota){
  return this.http.post<string>(this.url + "mascotas", mascota, {responseType: "text" as "json"});
}

guardarResponsable(responsable: Responsable){
  return this.http.post<string>(this.url + "responsables", responsable, {responseType: "text" as "json"});
}

  //METODOS EDITAR
  editarCliente(cliente: Cliente){
  return this.http.put<string>(this.url + "clientes", cliente, {responseType: "text" as "json"});
}

editarVeterinaria(veterinaria: Veterinaria){
  return this.http.put<string>(this.url + "vt", veterinaria, {responseType: "text" as "json"});
}

editarMascota(mascota: Mascota){
  return this.http.put<string>(this.url + "mascotas", mascota, {responseType: "text" as "json"});
}

editarResponsable(responsable: Responsable){
  return this.http.put<string>(this.url + "responsables", responsable, {responseType: "text" as "json"});
}

  //METODOS ELIMINAR
  eliminarCliente(idCliente: number){
  return this.http.delete<string>(this.url + "clientes/" + idCliente, {responseType: "text" as "json"});
}

eliminarVeterinaria(idVeterinaria: number){
  return this.http.delete<string>(this.url + "vt/" + idVeterinaria, {responseType: "text" as "json"});
}

eliminarMascota(idMascota: number){
  return this.http.delete<string>(this.url + "mascotas/" + idMascota, {responseType: "text" as "json"});
}

eliminarResponsable(idResponsable: number){
  return this.http.delete<string>(this.url + "responsables/" + idResponsable, {responseType: "text" as "json"});
}
  
  //BUSCAR
 buscarCliente(idCliente: number){
  return this.http.get<Cliente>(this.url + "clientes/" + idCliente);
}

buscarVeterinaria(idVeterinaria: number){
  return this.http.get<Veterinaria>(this.url + "vt/" + idVeterinaria);
}

buscarMascota(idMascota: number){
  return this.http.get<Mascota>(this.url + "mascotas/" + idMascota);
}

buscarResponsable(idResponsable: number){
  return this.http.get<Responsable>(this.url + "responsables/" + idResponsable);
}
}
