# 🛰️ Global Infrastructure Monitor

Sistema de monitoreo de infraestructura en tiempo real basado en una **arquitectura de microservicios**. El proyecto supervisa la latencia y el estado de servidores en múltiples sedes internacionales (España, Francia, Portugal, Brasil, etc.).

## 🚀 Características Técnicas

* **Arquitectura**: Microservicios desacoplados.
* **Backend**: Node.js con Express para la API REST.
* **Frontend**: JavaScript Vanilla (JS Puro), HTML5 y CSS3 (Grid/Flexbox).
* **Base de Datos**: MongoDB (NoSQL) para persistencia de telemetría.
* **Tiempo Real**: Actualización automática de la interfaz mediante polling eficiente.

## 🛠️ Requisitos previos

* Node.js instalado.
* MongoDB corriendo en `localhost:27017`.

## 📦 Estructura del Proyecto

```text
PROYECTO-INFRAESTRUCTURA/
├── microservicio-sensores/   # Emisor de datos (Simula sensores de red)
└── app-dashboard/            # Servidor Web y Frontend (Vanilla JS)


⚙️ Instalación y Configuración
Clonar el repositorio e instalar dependencias en ambos módulos:

Bash

# En microservicio-sensores
npm install
# En app-dashboard
npm install


Iniciar el Microservicio de Sensores:

Bash

cd microservicio-sensores
node emisor.js



Iniciar el Dashboard:

Bash

cd app-dashboard
node server.js

Acceso: Abre tu navegador en http://localhost:3000.

📊 Requisitos de la Oferta Cubiertos
[x] JavaScript Vanilla: Manipulación del DOM y Fetch API sin frameworks.

[x] Integración NoSQL: Conexión nativa con MongoDB.

[x] Microservicios: Comunicación asíncrona vía DB entre servicios.

[x] Node.js: Backend profesional y optimizado.

[x] Dashboard: Interfaz visual con alertas automáticas.