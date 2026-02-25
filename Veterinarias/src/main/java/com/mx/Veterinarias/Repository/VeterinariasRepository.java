package com.mx.Veterinarias.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mx.Veterinarias.Entity.Veterinarias;

@Repository
public interface VeterinariasRepository extends JpaRepository<Veterinarias, Integer>{

	Veterinarias findByNombreAndTelefono(String nombre, Long telefono);
}
