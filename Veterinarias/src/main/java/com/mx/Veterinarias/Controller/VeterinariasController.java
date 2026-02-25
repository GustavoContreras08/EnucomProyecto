package com.mx.Veterinarias.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mx.Veterinarias.Entity.Veterinarias;
import com.mx.Veterinarias.Service.VeterinariasService;

@RestController
@RequestMapping(path = "/vt")
public class VeterinariasController {

	@Autowired
	private VeterinariasService service;

	@GetMapping
	public ResponseEntity<?> listar(){
		if(service.listar().isEmpty()) {
			return ResponseEntity.noContent().build();
		}else {
			return ResponseEntity.ok(service.listar());
		}
	}

	@PostMapping
	public ResponseEntity<?> guardar(@RequestBody Veterinarias vete){
		
		// Validar nombres solo letras
		if(!vete.getNombre().matches("[A-Za-zÁÉÍÓÚáéíóúñÑ ]+")){
			return ResponseEntity.badRequest().body("El nombre solo debe contener letras");
		}
		
		//Validar duplicado
		Veterinarias duplicado = service.buscarPorNombreAndTelefono(vete.getNombre(), vete.getTelefono());

		if(duplicado != null){
			return ResponseEntity.badRequest().body("La veterinaria ya existe");
		}
		
		service.guardar(vete);
		return ResponseEntity.ok("Guardado");
	}

	@PutMapping
	public ResponseEntity<?> editar(@RequestBody Veterinarias vete ){
		if(service.buscar(vete.getIdVeterinaria()) == null) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("El registro no existe");
		}else {
			
			// Validar nombres solo letras
			if(!vete.getNombre().matches("[A-Za-zÁÉÍÓÚáéíóúñÑ ]+")){
				return ResponseEntity.badRequest().body("El nombre solo debe contener letras");
			}
			
			
			service.editar(vete);
			return ResponseEntity.ok("Editado");
			
		}
	}

	@DeleteMapping(path = "/{idVeterinaria}")
	public ResponseEntity<?> eliminar (@PathVariable int idVeterinaria){
		if(service.buscar(idVeterinaria) == null) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("El registro no existe");
		}else {
			service.eliminar(idVeterinaria);
			return ResponseEntity.ok("Eliminado");
		}
	}

	@GetMapping(path = "/{idVeterinaria}")
	public ResponseEntity<?> buscar(@PathVariable int idVeterinaria){
		if(service.buscar(idVeterinaria) == null) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body("El registro no existe");
		}else {
			return ResponseEntity.ok(service.buscar(idVeterinaria));
		}
	}
}
