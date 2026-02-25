import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Veterinaria } from '../../../Entidades/Veterinaria';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-veterinaria',
  imports: [],
  templateUrl: './listar-veterinaria.html',
  styleUrl: './listar-veterinaria.css',
})
export class ListarVeterinaria implements OnInit{

  constructor (private router: Router, private service : ServiceWS, private changeDetector: ChangeDetectorRef){}
  
  ngOnInit(): void {
    this.listarVeterinarias();
  }

  veter : Veterinaria = new Veterinaria();
  veters !: Veterinaria[];

  listarVeterinarias() {
    return this.service.listarVeterinaria().subscribe(data =>{
      this.veters = data;
      this.changeDetector.detectChanges();
    })
  }

  editarButton(veter : Veterinaria){
    localStorage.setItem('idVeterinaria', veter.idVeterinaria.toString());
    this.router.navigate(['editarVeterinaria']);
  }

  eliminarButtom(veter : Veterinaria){
      Swal.fire({
      title: "¿Seguro que quieres eliminar el ID: " + veter.idVeterinaria + " ?",
      text: "Este movimiento no se puede revertir!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, eliminalo"
      }).then((result) => {
        if (result.isConfirmed) {
          this.service.eliminarVeterinaria(veter.idVeterinaria).subscribe(data => {
          Swal.fire({
            title: "Eliminado!",
            text: JSON.stringify(data),
            icon: "success"
        });
        this.listarVeterinarias();
        });
      }else if(result.isDenied){
        Swal.fire({
          title: "Cancelado",
          text: "La eliminacion fue cancelada",
          icon: "info"
        })
      }
      this.listarVeterinarias();
  
    });
  
    }
}
