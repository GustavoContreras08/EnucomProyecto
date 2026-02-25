import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Mascota } from '../../../Entidades/Mascota';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-mascotas',
  imports: [FormsModule],
  templateUrl: './editar-mascotas.html',
  styleUrl: './editar-mascotas.css',
})
export class EditarMascotas {

  constructor(private router: Router, private service: ServiceWS, private changeDetectorRef: ChangeDetectorRef){}

  mascota : Mascota = new Mascota();

  ngOnInit(): void {
    this.buscarMascotas();
  }

  buscarMascotas() {
    let MascotaString = localStorage.getItem('idMascota');
    this.mascota.idMascota = Number(MascotaString);
    this.service.buscarMascota(this.mascota.idMascota).subscribe(data => {
      this.mascota = data;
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
  this.service.editarMascota(this.mascota).subscribe({
    next: (data) => {
      Swal.fire({
        title: "EDITAR",
        icon: "success",
        text: String(data),
        showConfirmButton: false,
        timer : 2500
      });

      this.router.navigate(['listarMascota']);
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
    this.router.navigate(['listarMascota']);
  }
}
