package com.mx.Veterinarias.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.mx.Veterinarias.Entity.Veterinarias;
import com.mx.Veterinarias.Repository.VeterinariasRepository;

@Service
public class VeterinariasService {

	@Autowired
	private VeterinariasRepository repo;

	public List<Veterinarias> listar(){
		return repo.findAll(Sort.by(Sort.Direction.ASC, "idVeterinaria"));
	}

	public void guardar(Veterinarias veter) {
		repo.save(veter);
	}

	public void editar(Veterinarias veter) {
		repo.save(veter);
	}

	public void eliminar(int idVeterinaria) {
		repo.deleteById(idVeterinaria);
	}

	public Veterinarias buscar(int idVeterinaria) {
		return repo.findById(idVeterinaria).orElse(null);
	}
	
	// ===== BUSCAR DUPLICADO =====
		public Veterinarias buscarPorNombreAndTelefono(String nombre, Long telefono ){
			return repo.findByNombreAndTelefono(nombre, telefono);
		}
}
