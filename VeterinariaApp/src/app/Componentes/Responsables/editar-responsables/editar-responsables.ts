import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Responsable } from '../../../Entidades/Responsable';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-responsables',
  imports: [FormsModule],
  templateUrl: './editar-responsables.html',
  styleUrl: './editar-responsables.css',
})
export class EditarResponsables {

  constructor(private router: Router, private service: ServiceWS, private changeDetectorRef: ChangeDetectorRef){}

  responsable : Responsable = new Responsable();

  ngOnInit(): void {
    this.buscarResponsable();
  }

  buscarResponsable() {
    let ResponsableString = localStorage.getItem('idResponsable');
    this.responsable.idResponsable = Number(ResponsableString);
    this.service.buscarResponsable(this.responsable.idResponsable).subscribe(data => {
      this.responsable = data;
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
  this.service.editarResponsable(this.responsable).subscribe({
    next: (data) => {
      Swal.fire({
        title: "EDITAR",
        icon: "success",
        text: String(data),
        showConfirmButton: false,
        timer : 2500
      });

      this.router.navigate(['listarResponsable']);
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
    this.router.navigate(['listarResponsable']);
  }
}
