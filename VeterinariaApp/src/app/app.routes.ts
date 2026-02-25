import { Routes } from '@angular/router';
import { ListarCliente } from './Componentes/Clientes/listar-cliente/listar-cliente';
import { GuardarCliente } from './Componentes/Clientes/guardar-cliente/guardar-cliente';
import { EditarCliente } from './Componentes/Clientes/editar-cliente/editar-cliente';
import { ListarMascotas } from './Componentes/Mascotas/listar-mascotas/listar-mascotas';
import { GuardarMascotas } from './Componentes/Mascotas/guardar-mascotas/guardar-mascotas';
import { EditarMascotas } from './Componentes/Mascotas/editar-mascotas/editar-mascotas';
import { ListarVeterinaria } from './Componentes/Veterinaria/listar-veterinaria/listar-veterinaria';
import { GuardarVeterinaria } from './Componentes/Veterinaria/guardar-veterinaria/guardar-veterinaria';
import { EditarVeterinaria } from './Componentes/Veterinaria/editar-veterinaria/editar-veterinaria';
import { ListarResponsables } from './Componentes/Responsables/listar-responsables/listar-responsables';
import { GuardarResponsables } from './Componentes/Responsables/guardar-responsables/guardar-responsables';
import { EditarResponsables } from './Componentes/Responsables/editar-responsables/editar-responsables';

export const routes: Routes = [

    //CLIENTES
    {path : 'listarCliente', component : ListarCliente},
    {path : 'guardarCliente', component : GuardarCliente},
    {path : 'editarCliente', component : EditarCliente},

    //MASCOTAS
    {path : 'listarMascota', component : ListarMascotas},
    {path : 'guardarMascota', component : GuardarMascotas},
    {path : 'editarMascota', component : EditarMascotas},

    //VETERINARIA
    {path : 'listarVeterinaria', component : ListarVeterinaria},
    {path : 'guardarVeterinaria', component : GuardarVeterinaria},
    {path : 'editarVeterinaria', component : EditarVeterinaria},

    //RESPONSABLE
    {path : 'listarResponsable', component : ListarResponsables},
    {path : 'guardarResponsable', component : GuardarResponsables},
    {path : 'editarResponsable', component : EditarResponsables},
];
