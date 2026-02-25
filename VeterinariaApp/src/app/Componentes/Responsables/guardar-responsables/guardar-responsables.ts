import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Responsable } from '../../../Entidades/Responsable';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-responsables',
  imports: [FormsModule],
  templateUrl: './guardar-responsables.html',
  styleUrl: './guardar-responsables.css',
})
export class GuardarResponsables {

  constructor(private router : Router, private service : ServiceWS){}

  responsable : Responsable = new Responsable();

  guardar(){
  this.service.guardarResponsable(this.responsable).subscribe({

    next: (data) => {
      Swal.fire({
        icon: 'success',
        title: "Guardar",
        text: String(data),
        showConfirmButton: false,
        timer: 2500
      });

      this.router.navigate(['listarResponsable']);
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
    this.router.navigate(['listarResponsable']);
  }
}
