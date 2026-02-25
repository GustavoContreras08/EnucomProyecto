import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Mascota } from '../../../Entidades/Mascota';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-mascotas',
  imports: [FormsModule],
  templateUrl: './guardar-mascotas.html',
  styleUrl: './guardar-mascotas.css',
})
export class GuardarMascotas {

  constructor(private router : Router, private service : ServiceWS){}

  mascota : Mascota = new Mascota();

  guardar(){
  this.service.guardarMascota(this.mascota).subscribe({

    next: (data) => {
      Swal.fire({
        icon: 'success',
        title: "Guardar",
        text: String(data),
        showConfirmButton: false,
        timer: 2500
      });

      this.router.navigate(['listarMascota']);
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
    this.router.navigate(['listarMascota']);
  }
}
