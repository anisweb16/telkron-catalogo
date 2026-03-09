# 🔌 Telkron — Catálogo Online de Componentes Electrónicos

> Proyecto de desarrollo completo: scraping · base de datos · API REST · frontend React  
> Concepto de rediseño y modernización para **TELKRON, S.A.** (Madrid, desde 1983)

![Stack](https://img.shields.io/badge/Backend-Spring%20Boot%203-brightgreen)
![Stack](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61dafb)
![Stack](https://img.shields.io/badge/Database-MySQL-orange)
![Stack](https://img.shields.io/badge/Scraping-Python-yellow)
![Stack](https://img.shields.io/badge/Status-Portfolio%20Project-lightgrey)

---

## 📋 Descripción

Telkron S.A. es un distribuidor de componentes electrónicos en Madrid con más de 40 años de experiencia y más de 50.000 referencias en catálogo. Su sitio web no disponía de un catálogo online funcional — los clientes debían llamar o acudir en persona para consultar disponibilidad.

Este proyecto es un **concepto de modernización no oficial** que incluye:

- Extracción automatizada del catálogo de productos mediante scraping
- Base de datos MySQL con 9.585 referencias únicas
- API REST completa con Spring Boot
- Frontend React moderno con búsqueda en tiempo real
- 7 páginas completas: inicio, catálogo, detalle, empresa, presupuesto, RMA, contacto

---

## 🗂️ Estructura del repositorio

```
telkron/
├── backend/                    # Spring Boot — API REST
│   ├── src/
│   │   └── main/
│   │       ├── java/com/telkron/
│   │       │   ├── Producto.java
│   │       │   ├── ProductoRepository.java
│   │       │   └── ProductoController.java
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
│
├── frontend/                   # React + Vite
│   ├── src/
│   │   ├── componentes/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Catalogo.jsx
│   │   │   ├── Detalle.jsx
│   │   │   ├── Empresa.jsx
│   │   │   ├── Presupuesto.jsx
│   │   │   ├── Rma.jsx
│   │   │   └── Contacto.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── scraping/                   # Scripts Python
│   ├── scrape_telkron.py       # Extracción de productos
│   ├── nettoyer.py             # Limpieza y deduplicación
│   ├── importar_mysql.py       # Importación a MySQL
│   └── telkron_propre.csv      # Datos limpios (9.585 productos)
│
└── README.md
```

---

## ⚙️ Tecnologías utilizadas

| Capa | Tecnología | Versión |
|------|-----------|---------|
| Scraping | Python + BeautifulSoup + Requests | 3.11+ |
| Base de datos | MySQL | 8.0 |
| Backend | Spring Boot + Spring Data JPA | 3.x |
| ORM | Hibernate | incluido en Spring |
| Frontend | React + Vite | 18 / 5 |
| HTTP Client | Axios | — |
| Routing | React Router DOM | v6 |
| Estilos | CSS personalizado (sin framework) | — |
| Fuentes | Google Fonts — Syne + DM Sans | — |

---

## 🚀 Instalación y ejecución

### Requisitos previos

- Java 17+
- Node.js 18+
- MySQL 8.0+
- Python 3.11+

---

### 1. Base de datos

```sql
CREATE DATABASE telkron_db;
```

Ejecutar el script de importación:

```bash
cd scraping/
pip install mysql-connector-python pandas
python importar_mysql.py
```

Esto importa los **9.585 productos** del archivo `telkron_propre.csv` a la tabla `productos`.

**Estructura de la tabla:**

```sql
CREATE TABLE productos (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  codigo      VARCHAR(100) UNIQUE NOT NULL,
  descripcion TEXT,
  categoria   VARCHAR(100),
  subcategoria VARCHAR(255)
);
```

---

### 2. Backend — Spring Boot

Editar `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/telkron_db
spring.datasource.username=root
spring.datasource.password=TU_CONTRASEÑA
spring.jpa.hibernate.ddl-auto=none
server.port=8080
```

Lanzar:

```bash
cd backend/
./mvnw spring-boot:run
```

El servidor arranca en `http://localhost:8080`

---

### 3. Frontend — React

```bash
cd frontend/
npm install
npm run dev
```

La aplicación arranca en `http://localhost:5173`

---

## 📡 Endpoints de la API

| Método | Endpoint | Descripción |
|--------|---------|-------------|
| `GET` | `/api/productos` | Todos los productos |
| `GET` | `/api/productos/{id}` | Producto por ID |
| `GET` | `/api/productos/buscar?q={term}` | Búsqueda por código o descripción |
| `GET` | `/api/productos/categoria/{cat}` | Filtrar por categoría |

**Ejemplo de respuesta:**

```json
{
  "id": 1,
  "codigo": "MIBAENCP",
  "descripcion": "BASE 5 ENCHUFE CON PROTECCION ESPECIAL ORDENADORES",
  "categoria": "Electronica",
  "subcategoria": "Electrónica > Bases Red"
}
```

---

## 🕷️ Scraping

Los datos fueron extraídos del catálogo público del sitio web original de Telkron (`telkron.es`) usando Python.

**Proceso:**

```
telkron.es (ASP clásico) 
  → scrape_telkron.py (BeautifulSoup)
  → telkron_catalogue.csv (126.575 filas brutas)
  → nettoyer.py (limpieza + deduplicación)
  → telkron_propre.csv (9.585 productos únicos)
  → importar_mysql.py
  → MySQL telkron_db
```

**Resultado:** 9.585 productos únicos con código, descripción, categoría y subcategoría.

---

## 🎨 Capturas del frontend

### Página de inicio
- Hero con buscador en tiempo real
- 12 categorías con descripción clara para usuarios no técnicos
- Estadísticas: 50.000+ referencias, 40+ años, respuesta en 24h
- Marcas distribuidoras: Fluke, JBC, Meanwell, Finder, Wera...

### Catálogo
- Búsqueda full-text conectada a la API
- Filtros rápidos por categoría (sin necesidad de conocer códigos)
- Resultados en grid con código, descripción y subcategoría

### Formularios
- Validación JavaScript en tiempo real en cada campo
- Campos con estado visual: verde (válido) / rojo (error)
- Formulario de presupuesto con filas dinámicas de productos
- Formulario RMA con condiciones y tabla de artículos

---

## 💡 Motivación del proyecto

Este proyecto nació como ejercicio de **prospección freelance** durante el primer año del Grado Superior DAM. El objetivo era:

1. Identificar un negocio local con web mejorable
2. Construir una demo funcional completa como argumento de venta
3. Practicar el stack completo: scraping → BD → API → frontend

Aunque el deal no se cerró (la empresa ya había renovado su web con Kit Digital), el proyecto quedó como demostración de capacidad técnica end-to-end.

---

## 👨‍💻 Autor

**Anis** — Estudiante DAM (Desarrollo de Aplicaciones Multiplataforma), Madrid  
Especialización: Backend · Bases de datos · Arquitectura de aplicaciones

---

## ⚠️ Disclaimer

Este proyecto es un **concepto de rediseño no oficial**. No está afiliado ni autorizado por TELKRON, S.A. Los datos del catálogo fueron extraídos de su sitio web público con fines exclusivamente educativos y de portfolio. No se ha publicado ningún servicio en producción con estos datos.
