import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Mascota } from '../../../Entidades/Mascota';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-mascotas',
  imports: [],
  templateUrl: './listar-mascotas.html',
  styleUrl: './listar-mascotas.css',
})
export class ListarMascotas implements OnInit{

  constructor (private router: Router, private service : ServiceWS, private changeDetector: ChangeDetectorRef){}

  mascota : Mascota = new Mascota();
  mascotas !: Mascota[];

  ngOnInit(): void {
    this.listarMascotas();
  }

  listarMascotas() {
    return this.service.listarMascotas().subscribe(data =>{
      this.mascotas = data;
      this.changeDetector.detectChanges();
    })
  }

  editarButton(mascota : Mascota){
    localStorage.setItem('idMascota', mascota.idMascota.toString());
    this.router.navigate(['editarMascota']);
  }

  eliminarButtom(mascota : Mascota){
      Swal.fire({
      title: "¿Seguro que quieres eliminar el ID: " + mascota.idMascota + " ?",
      text: "Este movimiento no se puede revertir!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, eliminalo"
      }).then((result) => {
        if (result.isConfirmed) {
          this.service.eliminarMascota(mascota.idMascota).subscribe(data => {
          Swal.fire({
            title: "Eliminado!",
            text: JSON.stringify(data),
            icon: "success"
        });
        this.listarMascotas();
        });
      }else if(result.isDenied){
        Swal.fire({
          title: "Cancelado",
          text: "La eliminacion fue cancelada",
          icon: "info"
        })
      }
      this.listarMascotas();
  
    });
  
    }

}
