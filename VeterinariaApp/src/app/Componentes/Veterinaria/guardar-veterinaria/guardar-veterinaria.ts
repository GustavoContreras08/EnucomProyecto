import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Veterinaria } from '../../../Entidades/Veterinaria';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guardar-veterinaria',
  imports: [FormsModule],
  templateUrl: './guardar-veterinaria.html',
  styleUrl: './guardar-veterinaria.css',
})
export class GuardarVeterinaria {

  constructor(private router : Router, private service : ServiceWS){}

  veter : Veterinaria = new Veterinaria();

  guardar(){
  this.service.guardarVeterinaria(this.veter).subscribe({

    next: (data) => {
      Swal.fire({
        icon: 'success',
        title: "Guardar",
        text: String(data),
        showConfirmButton: false,
        timer: 2500
      });

      this.router.navigate(['listarVeterinaria']);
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
    this.router.navigate(['listarVeterinaria']);
  }
}
