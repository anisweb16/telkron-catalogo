package com.telkron.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {

    // Búsqueda por descripción
    List<Producto> findByDescripcionContainingIgnoreCase(String descripcion);

    // Búsqueda por código
    List<Producto> findByCodigoContainingIgnoreCase(String codigo);

    // Búsqueda por categoría
    List<Producto> findByCategoriaIgnoreCase(String categoria);
}