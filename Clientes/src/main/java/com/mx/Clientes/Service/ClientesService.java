package com.mx.Clientes.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.mx.Clientes.Entity.Clientes;
import com.mx.Clientes.Repository.ClientesRepository;

@Service
public class ClientesService {

	@Autowired
	private ClientesRepository repo;

	public List<Clientes> listar(){
		return repo.findAll(Sort.by(Sort.Direction.ASC, "idCliente"));
	}

	public void guardar(Clientes cliente) {
		repo.save(cliente);
	}

	public void editar(Clientes cliente) {
		repo.save(cliente);
	}

	public void eliminar(int idCliente) {
		repo.deleteById(idCliente);
	}

	public Clientes buscar(int idCliente) {
		return repo.findById(idCliente).orElse(null);
	}
	
	//BUSCAR DUPLICADO
	public Clientes buscarPorNombreAndContacto(String nombre, Long contacto){
		return repo.findByNombreAndContacto(nombre, contacto);
	}

}
