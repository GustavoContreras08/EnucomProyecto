import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Veterinaria } from '../../../Entidades/Veterinaria';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-veterinaria',
  imports: [FormsModule],
  templateUrl: './editar-veterinaria.html',
  styleUrl: './editar-veterinaria.css',
})
export class EditarVeterinaria {

  constructor(private router: Router, private service: ServiceWS, private changeDetectorRef: ChangeDetectorRef){}

  veter : Veterinaria = new Veterinaria();

  ngOnInit(): void {
    this.buscarVeterinarias();
  }

  buscarVeterinarias() {
    let VeterinariaString = localStorage.getItem('idVeterinaria');
    this.veter.idVeterinaria = Number(VeterinariaString);
    this.service.buscarVeterinaria(this.veter.idVeterinaria).subscribe(data => {
      this.veter = data;
        Swal.fire({
        title: "EDITAR",
        icon: "success",
        text: "Informacion Cargada",
        draggable: true
        });
      this.changeDetectorRef.detectChanges();
    })
  }

  editarDatos(){
  this.service.editarVeterinaria(this.veter).subscribe({
    next: (data) => {
      Swal.fire({
        title: "EDITAR",
        icon: "success",
        text: String(data),
        showConfirmButton: false,
        timer : 2500
      });

      this.router.navigate(['listarVeterinaria']);
    },

    error: (err) => {
      Swal.fire({
        title: "Error",
        icon: "error",
        text: err.error
      });
    }

  });

}

  volver(){
    this.router.navigate(['listarVeterinaria']);
  }
}
