package com.mx.Responsables.Controller;

import java.util.List;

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

import com.mx.Responsables.Entity.Responsables;
import com.mx.Responsables.Service.ResponsablesService;

@RestController
@RequestMapping(path = "/responsables")
public class ResponsablesController {
	
	@Autowired
	private ResponsablesService service;
	
	@GetMapping
	public ResponseEntity<List<Responsables>> listar(){
		if(service.listar().isEmpty()) {
			return ResponseEntity.noContent().build();
		}else {
			return ResponseEntity.ok(service.listar());
		}
	}
	
	@PostMapping
	public ResponseEntity<?> guardar(@RequestBody Responsables responsables ){
		
		// Validar nombres solo letras
		if(!responsables.getNombre().matches("[A-Za-zÁÉÍÓÚáéíóúñÑ ]+")){
		return ResponseEntity.badRequest().body("El nombre solo debe contener letras");
		}
		
		//Validar duplicado
		Responsables duplicado = service.buscarPorNombreAndContacto(responsables.getNombre(), responsables.getContacto());

		if(duplicado != null){
			return ResponseEntity.badRequest().body("El responsable ya existe");
		}
				
			service.guardar(responsables);
			return ResponseEntity.status(HttpStatus.CREATED).body("Se registro con exito");
		}
	
	@PutMapping
	public ResponseEntity<?> editar(@RequestBody Responsables responsables){
		if (!service.existePorId(responsables.getIdResponsable())) {
	        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No se encontró al responsable con ID: " + responsables.getIdResponsable());
	    }
		
		
		service.guardar(responsables);
		return ResponseEntity.status(HttpStatus.CREATED).body("Se edito con exito");
	}
	
	
	@DeleteMapping("/{idResponsable}")
	public ResponseEntity<?> eliminar(@PathVariable Integer idResponsable) {
	    boolean existe = service.existePorId(idResponsable);
	    if (!existe) {
	        return ResponseEntity.notFound().build();
	    }

	    service.eliminar(idResponsable);
	    return ResponseEntity.ok("Responsable eliminado correctamente");
	}
	
	@GetMapping("/{idResponsable}")
	public ResponseEntity<Responsables> buscar(@PathVariable Integer idResponsable) {
	    Responsables responsable = service.buscar(idResponsable);

	    if (responsable != null) {
	        return ResponseEntity.ok(responsable);
	    } else {
	        return ResponseEntity.notFound().build();
	    }
	}
	
}
