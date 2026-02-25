package com.mx.Responsables.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.mx.Responsables.Entity.Responsables;
import com.mx.Responsables.Repository.ResponsablesRepository;

@Service
public class ResponsablesService {

	@Autowired
	private ResponsablesRepository repo;
	
	public List<Responsables> listar(){
		return repo.findAll(Sort.by(Sort.Direction.ASC, "idResponsable"));
	}
	
	public void guardar(Responsables responsable) {
		repo.save(responsable);
	}
	
	public void eliminar(int idResponsable) {
		repo.deleteById(idResponsable);
	}
	
	public Responsables buscar(int idResponsable) {
		return repo.findById(idResponsable).orElse(null);
	}
	
	public boolean existePorId(Integer idResponsable) {
	    return repo.existsById(idResponsable);
	}
	
	// ===== BUSCAR DUPLICADO =====
	public Responsables buscarPorNombreAndContacto(String nombre, Long contacto){
		return repo.findByNombreAndContacto(nombre, contacto);
	}
	
	
}
