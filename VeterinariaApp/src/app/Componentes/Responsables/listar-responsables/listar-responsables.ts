import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Responsable } from '../../../Entidades/Responsable';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-responsables',
  imports: [],
  templateUrl: './listar-responsables.html',
  styleUrl: './listar-responsables.css',
})
export class ListarResponsables implements OnInit{

  constructor (private router: Router, private service : ServiceWS, private changeDetector: ChangeDetectorRef){}

  responsable : Responsable = new Responsable();
  responsables !: Responsable[];

  ngOnInit(): void {
    this.listarResponsables();
  }
  
  listarResponsables() {
    return this.service.listarResponsable().subscribe(data =>{
      this.responsables = data;
      this.changeDetector.detectChanges();
    })
  }

  editarButton(responsable : Responsable){
    localStorage.setItem('idResponsable', responsable.idResponsable.toString());
    this.router.navigate(['editarResponsable']);
  }

  eliminarButtom(responsable : Responsable){
      Swal.fire({
      title: "¿Seguro que quieres eliminar el ID: " + responsable.idResponsable + " ?",
      text: "Este movimiento no se puede revertir!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, eliminalo"
      }).then((result) => {
        if (result.isConfirmed) {
          this.service.eliminarResponsable(responsable.idResponsable).subscribe(data => {
          Swal.fire({
            title: "Eliminado!",
            text: JSON.stringify(data),
            icon: "success"
        });
        this.listarResponsables();
        });
      }else if(result.isDenied){
        Swal.fire({
          title: "Cancelado",
          text: "La eliminacion fue cancelada",
          icon: "info"
        })
      }
      this.listarResponsables();
  
    });
  
    }

}
