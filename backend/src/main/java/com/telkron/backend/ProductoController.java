package com.telkron.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "*")
public class ProductoController {

    @Autowired
    private ProductoRepository repository;

    // Obtener todos los productos
    @GetMapping
    public List<Producto> getAll() {
        return repository.findAll();
    }

    // Buscar por palabra clave (descripción o código)
    @GetMapping("/buscar")
    public List<Producto> buscar(@RequestParam String q) {
        List<Producto> porDescripcion = repository.findByDescripcionContainingIgnoreCase(q);
        List<Producto> porCodigo = repository.findByCodigoContainingIgnoreCase(q);

        // Combinar resultados sin duplicados
        porCodigo.removeAll(porDescripcion);
        porDescripcion.addAll(porCodigo);
        return porDescripcion;
    }

    // Obtener producto por ID
    @GetMapping("/{id}")
    public Producto getById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    // Obtener productos por categoría
    @GetMapping("/categoria/{categoria}")
    public List<Producto> getByCategoria(@PathVariable String categoria) {
        return repository.findByCategoriaIgnoreCase(categoria);
    }
}