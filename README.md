# LE BASTARDO

<p align="center">
  <strong>Una web con carácter. Un proyecto sin domesticar.</strong>
</p>

<p align="center">
  <em>Digitalmente canalla. Absolutamente bastarda.</em>
</p>

---

## Sobre el proyecto

**Le Bastardo** es un proyecto de desarrollo web realizado por un equipo de tres desarrolladores con un objetivo común: poner en práctica los conocimientos adquiridos, seguir creciendo profesionalmente y construir una plataforma digital moderna, funcional y con personalidad propia.

El proyecto nace de una oportunidad real. Le Bastardo es un restaurante que se encuentra en plena expansión, aumentando su presencia social y dándose a conocer. Queremos acompañar ese crecimiento mediante una experiencia digital que permita acercar su propuesta gastronómica a nuevos clientes y facilitar la interacción con el restaurante.

Pero no queremos construir una web convencional.

Queremos trasladar al entorno digital la esencia del local: una identidad canalla, atrevida, underground y bastarda. Una experiencia reconocible, con personalidad desde el primer momento y que conecte con el carácter del restaurante.

## ¿Qué queremos construir?

Una plataforma web que reúna la experiencia pública del restaurante y las herramientas necesarias para su gestión interna.

### Web pública

- **Home:** presentación del restaurante y su identidad.
- **Carta digital:** consulta de categorías, productos e ingredientes.
- **Personalizador de tacos:** posibilidad de crear combinaciones personalizadas.
- **Reservas:** sistema de solicitud de reservas.
- **Carrito:** selección de productos, cantidades y comentarios.
- **Pedidos online:** proceso de compra con recogida o entrega a domicilio.
- **Reseñas:** acceso a las opiniones de los clientes.
- **Información legal:** políticas de privacidad y cookies.

### Panel de administración

- Gestión de productos y categorías.
- Consulta y gestión de pedidos.
- Control de disponibilidad.
- Panel de seguimiento y administración.
- Gestión interna según las necesidades del restaurante.

Estas funcionalidades forman parte del alcance previsto y se irán implementando progresivamente.

---

## Stack tecnológico

El frontend se desarrolla utilizando tecnologías modernas del ecosistema web.

| Tecnología | Utilización |
|---|---|
| Angular 21 | Framework principal del frontend |
| TypeScript | Tipado y lógica de aplicación |
| HTML5 | Estructura y contenido |
| SCSS | Arquitectura y estilos personalizados |
| Tailwind CSS 4 | Utilidades de estilos |
| RxJS | Programación reactiva |
| Angular Router | Navegación y enrutamiento |
| Angular SSR | Renderizado del lado del servidor |
| Vitest | Testing unitario y de componentes |
| Playwright | Testing End-to-End |
| Prettier | Formateo del código |
| Git y GitHub | Control de versiones y colaboración |
| Figma | Diseño y prototipado |

### Herramientas de desarrollo

- Visual Studio Code.
- Node.js.
- npm.
- Angular CLI.
- Git Bash.
- GitHub.

La arquitectura está preparada para separar la web pública del panel administrativo, facilitar la reutilización de componentes y permitir que las funcionalidades evolucionen de forma independiente.

---

## Requisitos previos

Antes de instalar el proyecto, asegúrate de tener instaladas las siguientes herramientas:

| Herramienta | Versión utilizada |
|---|---|
| Node.js | 24.13.0 |
| npm | 11.6.2 |
| Angular CLI | 21.2.34 |
| Git | Versión compatible con el repositorio |
| Visual Studio Code | Recomendado |

Puedes comprobar las versiones instaladas mediante:

```bash
node -v
npm -v
ng version
git --version
```

Se recomienda utilizar las mismas versiones de Node.js y npm que el equipo para evitar diferencias entre entornos.

---

## Instalación y ejecución local

### 1. Clonar el repositorio

Clona tu fork personal o el repositorio al que tengas acceso:

```bash
git clone https://github.com/TU_USUARIO/LeBastardo-Frontend.git
```

Accede al directorio:

```bash
cd LeBastardo-Frontend
```

### 2. Instalar dependencias

Instala las dependencias definidas en `package-lock.json`:

```bash
npm ci
```

Utilizamos `npm ci` para instalar una reproducción consistente de las dependencias del proyecto.

### 3. Arrancar la aplicación

Inicia el servidor de desarrollo:

```bash
npm start
```

Abre el navegador en:

```text
http://localhost:4200
```

La aplicación se ejecutará en modo desarrollo y permitirá comprobar los cambios durante la implementación.

### 4. Compilar el proyecto

Para generar una compilación de producción:

```bash
npm run build
```

Los archivos generados se encontrarán dentro de `dist/`.

---

## Comandos principales

| Comando | Descripción |
|---|---|
| `npm install` | Instala dependencias y actualiza el lockfile si es necesario |
| `npm ci` | Instala dependencias de forma reproducible |
| `npm start` | Arranca el servidor de desarrollo |
| `npm run build` | Compila la aplicación |
| `npm test` | Ejecuta los tests unitarios |
| `npm test -- --watch=false` | Ejecuta los tests una sola vez |
| `npm run test:e2e` | Ejecuta pruebas End-to-End |
| `npm run test:e2e:ui` | Abre la interfaz de Playwright |
| `npm run test:e2e:report` | Visualiza el informe de Playwright |

Para generar nuevos componentes Angular:

```bash
ng generate component ruta/nombre-componente
```

Para consultar los esquemas y opciones disponibles:

```bash
ng generate --help
```

---

## Flujo de trabajo con Git

El proyecto utiliza un flujo de trabajo basado en ramas para organizar el desarrollo y facilitar la colaboración entre los integrantes.

### Ramas principales

| Rama | Responsabilidad |
|---|---|
| `main` | Versión estable del proyecto |
| `developer` | Rama de integración del desarrollo |

Las funcionalidades, correcciones y tareas documentales se desarrollarán en ramas independientes.

### Convención de nombres

```text
feature/nombre-funcionalidad
fix/nombre-correccion
docs/nombre-documentacion
refactor/nombre-refactorizacion
test/nombre-pruebas
```

### Flujo habitual

**1. Actualizar la rama de desarrollo:**

```bash
git switch developer
git pull origin developer
```

**2. Crear una rama de trabajo:**

```bash
git switch -c feature/nombre-funcionalidad
```

**3. Preparar y guardar los cambios:**

```bash
git add .
git commit -m "feat: describe the functionality"
```

**4. Publicar la rama:**

```bash
git push -u origin feature/nombre-funcionalidad
```

**5. Abrir un Pull Request hacia `developer`.**

Una vez revisados y aprobados los cambios, se integrarán en la rama de desarrollo.

La rama `main` se reservará para versiones estables.

### Convención de commits

Se utilizará Conventional Commits:

| Prefijo | Utilización |
|---|---|
| `feat:` | Nueva funcionalidad |
| `fix:` | Corrección de errores |
| `docs:` | Documentación |
| `style:` | Cambios de formato o estilos sin modificar lógica |
| `refactor:` | Reestructuración del código |
| `test:` | Pruebas |
| `chore:` | Configuración y mantenimiento |

Ejemplo:

```bash
git commit -m "feat: add storefront layout"
```

---

## Roadmap del proyecto

El desarrollo se organizará por fases para mantener una evolución ordenada y verificable.

### Fase 1. Preparación y configuración

- [x] Inicialización de Angular.
- [x] Configuración de TypeScript y SCSS.
- [x] Integración de Tailwind CSS.
- [x] Configuración de SSR.
- [x] Configuración de Vitest.
- [x] Integración de Playwright.
- [x] Configuración inicial de Git y GitHub.
- [x] Organización inicial de carpetas.
- [ ] Documentación técnica completa en GitHub Wiki.

### Fase 2. Arquitectura frontend

- [ ] Implementación del layout público.
- [ ] Implementación del layout administrativo.
- [ ] Configuración de rutas y lazy loading.
- [ ] Guards de autenticación.
- [ ] Estructura de servicios e interceptores.
- [ ] Componentes compartidos.
- [ ] Sistema global de estilos y diseño.

### Fase 3. Web pública

- [ ] Página de inicio.
- [ ] Carta y catálogo de productos.
- [ ] Personalizador de tacos.
- [ ] Carrito de compra.
- [ ] Checkout.
- [ ] Reservas.
- [ ] Reseñas e información legal.

### Fase 4. Panel administrativo

- [ ] Acceso administrativo.
- [ ] Dashboard.
- [ ] Gestión de productos.
- [ ] Gestión de pedidos.
- [ ] Disponibilidad.
- [ ] Configuración administrativa.

### Fase 5. Integración y validación

- [ ] Integración con backend.
- [ ] Validación de flujos de pedidos.
- [ ] Integración de notificaciones.
- [ ] Pruebas funcionales.
- [ ] Pruebas responsive.
- [ ] Accesibilidad.
- [ ] Optimización y despliegue.

*El roadmap representa la planificación inicial y podrá evolucionar según las necesidades del restaurante y las decisiones del equipo.*

---

## Testing y calidad

El testing forma parte del proceso de desarrollo desde el inicio.

Utilizamos dos herramientas principales:

**Vitest**
- Pruebas unitarias.
- Pruebas de componentes.
- Validación de lógica y comportamiento.

**Playwright**
- Pruebas End-to-End.
- Comprobación de navegación.
- Validación de flujos de usuario.
- Compatibilidad mediante distintos navegadores y perfiles móviles emulados.

Antes de integrar cambios en `developer`, se deberán ejecutar las pruebas correspondientes y comprobar que la aplicación compila correctamente.

---

## Documentación

La documentación técnica y las decisiones de desarrollo se mantendrán en la [GitHub Wiki](../../wiki).

Allí se recogerán:

- Configuración detallada del entorno.
- Arquitectura frontend.
- Estructura de carpetas.
- Routing y layouts.
- Sistema de estilos.
- Componentes y funcionalidades.
- Testing.
- Flujo de trabajo Git.
- Decisiones técnicas y justificación.
- Guías de incorporación y mantenimiento.

El README funciona como punto de entrada al proyecto. La Wiki será la referencia técnica ampliada.

---

## Equipo

Proyecto desarrollado por un equipo de tres desarrolladores.

Nuestro objetivo es convertir los conocimientos adquiridos en una solución real, trabajar de forma colaborativa y construir un producto que responda a las necesidades del restaurante.

---

<p align="center">
  <strong>Tres desarrolladores. Una identidad que no se domestica.</strong>
  <br>
  <em>LE BASTARDO</em>
</p>