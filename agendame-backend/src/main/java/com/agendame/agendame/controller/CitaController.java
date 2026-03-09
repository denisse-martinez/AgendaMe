package com.agendame.agendame.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.agendame.agendame.entity.Cita;
import com.agendame.agendame.repository.CitaRepository;

@RestController
@RequestMapping("/api/citas")
@CrossOrigin(origins = "http://localhost:5173")
public class CitaController {

    @Autowired
    private CitaRepository repo;

    @GetMapping
    public List<Cita> listar() {
        return repo.findAll();
    }

    @PostMapping
    public Cita guardar(@RequestBody Cita cita) {
        cita.setEstado("Pendiente");
        return repo.save(cita);
    }

    @PutMapping("/{id}")
    public Cita actualizar(@PathVariable Long id, @RequestBody Cita citaActualizada) {
        Cita cita = repo.findById(id).orElseThrow();

        cita.setNombre(citaActualizada.getNombre());
        cita.setTelefono(citaActualizada.getTelefono());
        cita.setMotivo(citaActualizada.getMotivo());
        cita.setFecha(citaActualizada.getFecha());
        cita.setEstado(citaActualizada.getEstado());

        return repo.save(cita);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
