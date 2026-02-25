import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceWS } from '../../../Service/service-ws';
import { Cliente } from '../../../Entidades/Cliente';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-editar-cliente',
  imports: [FormsModule],
  templateUrl: './editar-cliente.html',
  styleUrl: './editar-cliente.css',
})
export class EditarCliente {

  constructor(private router: Router, private service: ServiceWS, private changeDetectorRef: ChangeDetectorRef){}

  cliente : Cliente = new Cliente();

  ngOnInit(): void {
    this.buscarClientes();
  }

  buscarClientes() {
    let ClienteString = localStorage.getItem('idCliente');
    this.cliente.idCliente = Number(ClienteString);
    this.service.buscarCliente(this.cliente.idCliente).subscribe(data => {
      this.cliente = data;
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
  this.service.editarCliente(this.cliente).subscribe({
    next: (data) => {
      Swal.fire({
        title: "EDITAR",
        icon: "success",
        text: String(data),
        showConfirmButton: false,
        timer : 2500
      });

      this.router.navigate(['listarCliente']);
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
    this.router.navigate(['listarCliente']);
  }
}
