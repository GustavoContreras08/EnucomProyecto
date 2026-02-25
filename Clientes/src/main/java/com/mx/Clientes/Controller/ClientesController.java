package com.mx.Clientes.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.HttpStatus;

import com.mx.Clientes.Entity.Clientes;
import com.mx.Clientes.Service.ClientesService;

@RestController
@RequestMapping(path = "/clientes")
public class ClientesController {

	@Autowired
	private ClientesService service;

	@GetMapping
	public ResponseEntity<?> listar(){
		if(service.listar().isEmpty()) {
			return ResponseEntity.noContent().build();
		}else {
			return ResponseEntity.ok(service.listar());
		}
	}

	@PostMapping
	public ResponseEntity<?> guardar(@RequestBody Clientes clientes){
		
		// Validar nombres solo letras
		if(!clientes.getNombre().matches("[A-Za-zÁÉÍÓÚáéíóúñÑ ]+")){
		return ResponseEntity.badRequest().body("El nombre solo debe contener letras");
		}		
		
		//Validar duplicado
		Clientes duplicado = service.buscarPorNombreAndContacto(clientes.getNombre(), clientes.getContacto());

		if(duplicado != null){
			return ResponseEntity.badRequest().body("El cliente ya existe");
		}
		
		service.guardar(clientes);
		return ResponseEntity.ok("Guardado");
	}

	@PutMapping
	public ResponseEntity<?> editar(@RequestBody Clientes clientes){
		if(service.buscar(clientes.getIdCliente()) == null) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("El registro no existe");
		}else {
			
			// Validar nombres solo letras
			if(!clientes.getNombre().matches("[A-Za-zÁÉÍÓÚáéíóúñÑ ]+")){
			return ResponseEntity.badRequest().body("El nombre solo debe contener letras");
			}else {
				
				
			
			service.editar(clientes);
			return ResponseEntity.ok("Editado");
		
			}
		}
	}

	@DeleteMapping(path = "/{idCliente}")
	public ResponseEntity<?> eliminar (@PathVariable int idCliente){
		if(service.buscar(idCliente) == null) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("El registro no existe");
		}else {
			service.eliminar(idCliente);
			return ResponseEntity.ok("Eliminado");
		}
	}

	@GetMapping(path = "/{idCliente}")
	public ResponseEntity<?> buscar(@PathVariable int idCliente){
		if(service.buscar(idCliente) == null) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("El registro no existe");
		}else {
			return ResponseEntity.ok(service.buscar(idCliente));
		}
	}
}
