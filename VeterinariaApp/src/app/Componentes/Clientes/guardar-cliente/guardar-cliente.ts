import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Cliente } from '../../../Entidades/Cliente';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-cliente',
  imports: [FormsModule],
  templateUrl: './guardar-cliente.html',
  styleUrl: './guardar-cliente.css',
})
export class GuardarCliente {

  constructor(private router : Router, private service : ServiceWS){}

  cliente : Cliente = new Cliente();

  guardar(){
  this.service.guardarCliente(this.cliente).subscribe({

    next: (data) => {
      Swal.fire({
        icon: 'success',
        title: "Guardar",
        text: String(data),
        showConfirmButton: false,
        timer: 2500
      });

      this.router.navigate(['listarCliente']);
    },

    error: (err) => {
      Swal.fire({
        icon: 'error',
        title: "Error",
        text: err.error
      });
    }

  });

}

volver(){
    this.router.navigate(['listarCliente']);
  }
}
