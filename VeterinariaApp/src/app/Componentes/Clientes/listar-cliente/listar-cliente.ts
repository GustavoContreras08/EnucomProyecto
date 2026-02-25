import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Cliente } from '../../../Entidades/Cliente';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-listar-cliente',
  imports: [],
  templateUrl: './listar-cliente.html',
  styleUrl: './listar-cliente.css',
})
export class ListarCliente implements OnInit{

  constructor (private router: Router, private service : ServiceWS, private changeDetector: ChangeDetectorRef){}

  cliente : Cliente = new Cliente();
  clientes !: Cliente[];

  ngOnInit(): void {
    this.listarClientes();
  }

  listarClientes() {
    return this.service.listarCliente().subscribe(data =>{
      this.clientes = data;
      this.changeDetector.detectChanges();
    })
  }

  editarButton(cliente : Cliente){
    localStorage.setItem('idCliente', cliente.idCliente.toString());
    this.router.navigate(['editarCliente']);
  }

  eliminarButtom(cliente : Cliente){
      Swal.fire({
      title: "¿Seguro que quieres eliminar el ID: " + cliente.idCliente + " ?",
      text: "Este movimiento no se puede revertir!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, eliminalo"
      }).then((result) => {
        if (result.isConfirmed) {
          this.service.eliminarCliente(cliente.idCliente).subscribe(data => {
          Swal.fire({
            title: "Eliminado!",
            text: JSON.stringify(data),
            icon: "success"
        });
        this.listarClientes();
        });
      }else if(result.isDenied){
        Swal.fire({
          title: "Cancelado",
          text: "La eliminacion fue cancelada",
          icon: "info"
        })
      }
      this.listarClientes();
  
    });
  
    }

}
