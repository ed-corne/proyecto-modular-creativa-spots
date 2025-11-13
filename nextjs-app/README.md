# 🌟 CREATIVA - Spots Para Fotos

Aplicación web para explorar y compartir spots ideales para sesiones fotográficas.
El proyecto está desarrollado con [Next.js](https://nextjs.org/), un framework de React que facilita la creación de aplicaciones web modernas, rápidas y escalables.

## 🛠️ Tecnologías Utilizadas

- [Next.js](https://nextjs.org/) - Framework principal de React.
- [React](https://react.dev/) - Librería para construir interfaces de usuario.
- [Node.js](https://nodejs.org/) - Entorno de ejecución para JavaScript.
- [Tailwind CSS](https://tailwindcss.com/) - Framework de estilos para diseño responsivo.

## 📂 Estructura del Proyecto

- `public/`: Contiene archivos estáticos accesibles públicamente, como imágenes, íconos y recursos que no requieren procesamiento por parte de React.
- `src/`: Contiene todo el código fuente principal del proyecto.

  - `app/`: Carpeta principal donde se organiza la aplicación con el enrutamiento de Next.js.

    - `(pages)/`: Subcarpeta con las diferentes vistas/páginas dinámicas y estáticas de la app.
    - `api/`: Endpoints creados con Next.js para manejar peticiones del lado del servidor (APIs internas).
    - `auth/`: Manejo de autenticación de usuarios y lógica relacionada (login, registro, tokens, etc.).
    - `login/`: Vista y lógica para el inicio de sesión de los usuarios.
    - `layout.jsx`: Estructura principal (encampsula los providers).
    - `page.jsx`: Página principal (landing page) de la aplicación.
    - `providers.jsx`: Configuración de proveedores de contexto o librerías externas que necesitan envolverse alrededor de la app.

  - `components/`: Componentes reutilizables de React como botones, modales, formularios y elementos UI.
  - `context/`: Archivos para manejar el estado global de la aplicación usando Context API.
  - `hooks/`: Hooks personalizados que encapsulan lógica reutilizable.
  - `services/`: Funciones que se encargan de la comunicación con APIs externas o internas.
  - `utils/`: Funciones auxiliares/utilitarias (formateo de fechas, validaciones, etc.).
  - `midelware.js`: Middleware para interceptar y manejar solicitudes/respuestas antes de llegar a los endpoints o páginas.

- `package.json`: Contiene las dependencias, scripts de desarrollo y configuración del proyecto.

## 📋 Requisitos Previos

Asegúrate de tener instalado en tu equipo:

- [Node.js (versión LTS recomendada)](https://nodejs.org/en/)
- npm (viene incluido con Node.js)

## 📗 Instalación

1. Clona este repositorio a tu máquina local utilizando el siguiente comando:

   ```bash
   git clone https://github.com/ed-corne/proyecto-modular.git
   ```

2. Navega al directorio del proyecto:

   ```bash
   cd proyecto-modular
   ```

3. Instala las dependencias utilizando npm:

   ```bash
   npm install
   ```

4. Inicia el servidor de desarrollo con el siguiente comando:

   ```bash
   npm run dev
   ```

5. Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicacion.

---

👨🏻‍💻💚.
