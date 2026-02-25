package com.mx.Mascotas.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mx.Mascotas.Entity.Mascotas;

@Repository
public interface MascotasRepository extends JpaRepository<Mascotas, Integer>{
	
	Mascotas findByNombreAndClienteId(String nombre, Integer clienteId);

}
