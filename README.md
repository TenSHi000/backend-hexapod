# Hexapod Backend

API RESTful desarrollada con **Node.js**, **Express** y **MongoDB** para la gestión de usuarios y casos clínicos/técnicos del sistema Hexápod.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

---

## Tabla de Contenidos
- [Características](#-características)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Endpoints de la API](#-endpoints-de-la-api)
- [Modelos de Datos](#-modelos-de-datos)

---

##  Características
- **Autenticación segura:** Inicio de sesión con contraseñas encriptadas mediante `bcryptjs`.
- **Gestión de casos (CRUD):** Creación, consulta general, búsqueda por ID y eliminación de registros de casos.
- **Inicialización rápida:** Endpoint dedicado para generar un usuario administrador por defecto.
- **Monitoreo:** Ruta de verificación de estado (*Health Check*) del servidor.

---

## Tecnologías Utilizadas
* **Entorno de ejecución:** Node.js
* **Framework web:** Express (`^4.18.2`)
* **Base de datos y ODM:** MongoDB & Mongoose (`^7.5.0`)
* **Seguridad y utilidades:** `bcryptjs` (`^2.4.3`), `cors` (`^2.8.5`), `dotenv` (`^16.3.1`)
* **Desarrollo:** Nodemon (`^3.0.1`)

---

##  Estructura del Proyecto

```text
hexapod-backend/
├── models/
│   ├── Case.js          # Esquema de Mongoose para los casos
│   └── User.js          # Esquema de Mongoose para los usuarios
├── .env                 # Variables de entorno 
├── package.json         # Dependencias y scripts del proyecto
└── server.js            # Punto de entrada, configuración y rutas de la API
```

---

##  Instalación y Configuración

1. **Clonar el repositorio:**
   ```bash
   git clone <url-de-tu-repositorio>
   cd hexapod-backend
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto y define las siguientes variables:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/hexapodDB
   ```

4. **Ejecutar el servidor:**
   * **Modo desarrollo (con recarga automática):**
     ```bash
     npm run dev
     ```
   * **Modo producción:**
     ```bash
     npm start
     ```

---

##  Endpoints de la API

### Autenticación y Sistema

| Método | Ruta | Descripción | Body (JSON) |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/init` | Crea el usuario `admin` inicial (pass: `1234`) si no existe. | *Ninguno* |
| `POST` | `/api/login` | Inicia sesión y devuelve el `userId`. | `{ "username": "...", "password": "..." }` |
| `GET` | `/api/health` | Verifica que el servidor esté activo. | *Ninguno* |

### Gestión de Casos

| Método | Ruta | Descripción | Parámetros / Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/cases` | Crea un nuevo caso en la base de datos. | JSON según esquema `Case` |
| `GET` | `/api/cases` | Obtiene la lista completa de casos registrados. | *Ninguno* |
| `GET` | `/api/cases/:caseId` | Obtiene los detalles de un caso específico. | `caseId` en la URL |
| `DELETE` | `/api/cases/:caseId` | Elimina un caso por su identificador. | `caseId` en la URL |

---

##  Modelos de Datos

### Usuario (`User`)
```javascript
{
  username: String, // Requerido, único
  password: String  // Requerido (encriptado)
}
```

### Caso (`Case`)
```javascript
{
  caseId: String,          // Requerido, único
  patientName: String,     // Requerido
  caseName: String,        // Requerido
  creationDate: Date,      // Por defecto: Date.now
  requiredMm: Number,      // Requerido
  mmPerTenDays: Number,    // Requerido
  initialStruts: [Number], // Arreglo numérico
  adjustmentTable: [[Number]], // Matriz numérica
  createdBy: String        // Opcional
}
```
