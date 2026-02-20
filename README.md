
# Node.js & MySQL Dockerized API

Este proyecto es una **API REST** técnica construida con **Node.js** y **Express**, orquestada completamente mediante **Docker**. Implementa un sistema de persistencia en **MySQL** con manejo de resiliencia mediante pools de conexiones y healthchecks de infraestructura.

## Tecnologías Utilizadas

-   **Backend:** Node.js (v18) & Express.
    
-   **Base de Datos:** MySQL (v8.0).
    
-   **Orquestación:** Docker & Docker Compose.
    
-   **Driver DB:** `mysql2` (implementando Connection Pooling y Promesas).
    

## Arquitectura del Proyecto

El sistema se divide en dos servicios principales interconectados en una red virtual de Docker:

1.  **`api_node`**: Servicio de backend que expone los endpoints. Depende del estado "healthy" de la base de datos.
    
2.  **`db`**: Servidor MySQL que utiliza un volumen persistente para los datos y un script de inicialización automática (`init.sql`).
    

## Instalación y Despliegue

### Requisitos Previos

-   Docker instalado.
    
-   Docker Compose (en Arch Linux: `sudo pacman -S docker-compose`).
    

### Pasos

1.  **Clonar el repositorio:**


    ```bash
    git clone <tu-url-de-github>
    cd app-docker-practice
    
    ```
    
2.  **Configurar variables de entorno:** Crea un archivo `.env` en la raíz con el siguiente contenido:
    

    
    ```text
    DB_PASSWORD=tu_password
    DB_NAME=example-docker-db
    
    ```
    
3.  **Levantar la infraestructura:**

    
    ```bash
    docker compose up --build
    
    ```
    

##  API Endpoints


|Método|Endpoint|Descripcion|
|--|--|--|
| `GET` | /items` |Lista todos los productos en la base de datos. |
|`POST`| `/items`|Agrega un nuevo producto (requiere `id, name, price, amount` en el body).



### Ejemplo de uso con `curl`:

```bash
curl -X POST -H "Content-Type: application/json" -d '{"id": 0, "name": "Laptop", "price": 5000, "amount": 3}' http://localhost:3000/items

```

## Características Técnicas Destacadas

-   **Healthchecks:** El servicio de la API espera a que MySQL esté totalmente listo para recibir peticiones antes de iniciar, evitando errores de conexión en el arranque.
    
-   **Connection Pooling:** Se utiliza un pool de conexiones para optimizar el rendimiento y manejar reconexiones automáticas.
    
-   **Persistencia:** Los datos de MySQL se almacenan en un volumen de Docker, lo que garantiza que la información no se pierda al apagar los contenedores.
    
-   **Init Script:** Uso de `/docker-entrypoint-initdb.d/` para la creación automatizada de esquemas al primer arranque.
