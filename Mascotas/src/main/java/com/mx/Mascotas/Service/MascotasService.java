package com.mx.Mascotas.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.mx.Mascotas.Repository.MascotasRepository;
import com.mx.Mascotas.Entity.Mascotas;

@Service
public class MascotasService {

	@Autowired
	private MascotasRepository repo;
	
	public List<Mascotas> listar(){
		return repo.findAll(Sort.by(Sort.Direction.ASC, "idMascota"));
	}
	
	public void guardar(Mascotas mascotas ) {
		repo.save(mascotas);
	}
	
	public void eliminar(int idMascotas) {
		repo.deleteById(idMascotas);
	}
	
	public Mascotas buscar(int idMascotas) {
		return repo.findById(idMascotas).orElse(null);
	}
	
	public boolean existePorId(Integer idMascotas) {
	    return repo.existsById(idMascotas);
	}
	
	// ===== BUSCAR DUPLICADO =====
	public Mascotas buscarPorNombreAndClienteId(String nombre, Integer clienteId){
		return repo.findByNombreAndClienteId(nombre, clienteId);
	}
}
