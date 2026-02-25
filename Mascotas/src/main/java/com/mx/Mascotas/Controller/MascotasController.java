package com.mx.Mascotas.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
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

import com.mx.Mascotas.Entity.Mascotas;
import com.mx.Mascotas.Service.MascotasService;

@RestController
@RequestMapping(path = "/mascotas")
public class MascotasController {

	@Autowired
	private MascotasService service;
	
	@GetMapping
	public ResponseEntity<List<Mascotas>> listar(){
		if(service.listar().isEmpty()) {
			return ResponseEntity.noContent().build();
		}else {
			return ResponseEntity.ok(service.listar());
		}
	}
	
	@PostMapping
	public ResponseEntity<?> guardar(@RequestBody Mascotas mascotas ){
		
		// Validar nombres solo letras
		if(!mascotas.getNombre().matches("[A-Za-zÁÉÍÓÚáéíóúñÑ ]+")){
		return ResponseEntity.badRequest().body("El nombre solo debe contener letras");
		}
		
		//Validar duplicado
		Mascotas duplicado = service.buscarPorNombreAndClienteId(mascotas.getNombre(), mascotas.getClienteId());

		if(duplicado != null){
			return ResponseEntity.badRequest().body("La mascota ya existe");
		}
				
		service.guardar(mascotas);
		return ResponseEntity.status(HttpStatus.CREATED).body("Se registro con exito");
		
	}
	
	
	@PutMapping
	public ResponseEntity<?> editar(@RequestBody Mascotas mascotas){
		if (!service.existePorId(mascotas.getIdMascota())) {
	        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No se encontró la mascota con ID: " + mascotas.getIdMascota());
	    }
		
		// Validar nombres solo letras
		if(!mascotas.getNombre().matches("[A-Za-zÁÉÍÓÚáéíóúñÑ ]+")){
		return ResponseEntity.badRequest().body("El nombre solo debe contener letras");
		}
		
		if(!mascotas.getRaza().matches("[A-Za-zÁÉÍÓÚáéíóúñÑ ]+")){
		return ResponseEntity.badRequest().body("El nombre solo debe contener letras");
		}
		
		
		
		service.guardar(mascotas);
		return ResponseEntity.status(HttpStatus.CREATED).body("Se edito con exito");
	}
	
	
	@DeleteMapping("/{idMascota}")
	public ResponseEntity<?> eliminar(@PathVariable Integer idMascota) {
	    boolean existe = service.existePorId(idMascota);
	    if (!existe) {
	        return ResponseEntity.notFound().build();
	    }

	    service.eliminar(idMascota);
	    return ResponseEntity.ok("Mascota eliminada correctamente");
	}
	
	@GetMapping("/{idMascota}")
	public ResponseEntity<Mascotas> buscar(@PathVariable Integer idMascota) {
	    Mascotas mascota = service.buscar(idMascota);

	    if (mascota != null) {
	        return ResponseEntity.ok(mascota);
	    } else {
	        return ResponseEntity.notFound().build();
	    }
	}
}
