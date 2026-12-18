# Le Bastardo | Frontend

Aplicación web de **Le Bastardo**, restaurante especializado en tacos franceses ubicado en Gijón, Asturias. Este repositorio contiene el desarrollo frontend de la plataforma, incluyendo la experiencia pública de compra y el futuro panel de administración.

El proyecto se desarrolla con Angular, priorizando una arquitectura modular, componentes reutilizables, rendimiento, accesibilidad y una experiencia responsive.

---

## 1. Stack tecnológico

### Core

| Tecnología | Versión | Uso |
|---|---:|---|
| Angular | 21.2.28 | Framework frontend |
| TypeScript | 5.9.3 | Lenguaje principal |
| Node.js | 24.13.0 | Entorno de ejecución |
| npm | 11.6.2 | Gestor de paquetes |
| RxJS | 7.8.2 | Programación reactiva |

### Estilos y diseño

| Tecnología | Versión | Uso |
|---|---:|---|
| SCSS | Integrado | Estilos globales y arquitectura CSS |
| Tailwind CSS | 4.3.5 | Clases de utilidad |
| PostCSS | 8.5.35 | Procesamiento de estilos |
| Prettier | 3.10.3 | Formateo de código |

### Testing

| Tecnología | Versión | Uso |
|---|---:|---|
| Vitest | 4.1.12 | Pruebas unitarias y de componentes |
| Playwright | 1.66.1 | Pruebas end-to-end |

### Infraestructura

- Angular SSR (Server-Side Rendering).
- Angular Router.
- Configuración standalone.
- Lazy loading previsto para las funcionalidades.
- Git y GitHub para control de versiones.

---

## 2. Requisitos previos

Antes de ejecutar el proyecto es necesario tener instalado:

- Node.js 24.13.0.
- npm 11.6.2.
- Git.
- Visual Studio Code (recomendado).

Comprobar las versiones:

```bash
node -v
npm -v
git --version
```

---

## 3. Instalación

Clonar el repositorio:

```bash
git clone https://github.com/QuadStackSolutions/LeBastardo-Frontend.git
```

Acceder al directorio:

```bash
cd LeBastardo-Frontend
```

Instalar dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm start
```

La aplicación estará disponible en:

```text
http://localhost:4200
```

---

## 4. Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor de desarrollo de Angular |
| `npm run build` | Genera la compilación de producción |
| `npm run watch` | Compila en modo desarrollo y observa cambios |
| `npm test` | Ejecuta las pruebas unitarias |
| `npm test -- --watch=false` | Ejecuta las pruebas unitarias una vez |
| `npm run test:e2e` | Ejecuta las pruebas E2E |
| `npm run test:e2e:ui` | Abre la interfaz de Playwright |
| `npm run test:e2e:report` | Muestra el informe HTML de Playwright |

### Compilación

```bash
npm run build
```

Angular genera los archivos de salida en:

```text
dist/LeBastardo-Frontend/
```

El proyecto mantiene configurado SSR para el renderizado del lado del servidor.

---

## 5. Configuración de estilos

El proyecto utiliza una estrategia combinada de SCSS y Tailwind CSS 4.

### SCSS

Se utilizará para:

- Estilos globales.
- Variables y tokens de diseño.
- Mixins y funciones.
- Tipografía.
- Animaciones complejas.
- Estilos específicos de componentes.

### Tailwind CSS

Se utilizará para:

- Utilidades de layout.
- Espaciados.
- Flexbox y Grid.
- Responsive design.
- Ajustes rápidos de presentación.

### Configuración actual

La integración se realiza mediante:

- `@tailwindcss/postcss`.
- `.postcssrc.json`.
- `src/tailwind.css`.
- `src/styles.scss`.

El archivo `angular.json` carga ambos archivos de estilos globales.

---

## 6. Testing

El proyecto incorpora dos niveles de pruebas.

### Vitest

Utilizado para pruebas unitarias y de componentes Angular.

Ejecutar:

```bash
npm test
```

Ejecutar una única vez:

```bash
npm test -- --watch=false
```

### Playwright

Utilizado para validar el comportamiento de la aplicación desde el navegador.

Configuración actual:

| Proyecto | Navegador / dispositivo |
|---|---|
| chromium | Desktop Chrome |
| firefox | Desktop Firefox |
| webkit | Desktop Safari |
| edge | Microsoft Edge |
| mobile-chrome | Pixel 7 |
| mobile-safari | iPhone 13 |

Los dispositivos móviles se ejecutan mediante emulación.

Instalar los navegadores de Playwright:

```bash
npx playwright install
```

Ejecutar las pruebas:

```bash
npm run test:e2e
```

Abrir la interfaz de pruebas:

```bash
npm run test:e2e:ui
```

Consultar el informe:

```bash
npm run test:e2e:report
```

### Estado inicial de validación

Durante la configuración inicial se verificó:

- Compilación de Angular: correcta.
- Pruebas unitarias: 2 pruebas superadas.
- Pruebas E2E: 6 pruebas superadas.

---

## 7. Control de versiones

Repositorio oficial:

[QuadStackSolutions/LeBastardo-Frontend](https://github.com/QuadStackSolutions/LeBastardo-Frontend)

### Ramas principales

| Rama | Responsabilidad |
|---|---|
| `main` | Versión estable del proyecto |
| `developer` | Integración del desarrollo |

### Convención de ramas

Las funcionalidades se desarrollarán en ramas independientes:

```text
feature/nombre-funcionalidad
fix/nombre-correccion
refactor/nombre-refactorizacion
```

Ejemplos:

```text
feature/home
feature/menu
feature/taco-builder
feature/cart
fix/cart-validation
```

### Flujo de trabajo

1. Partir de la rama `developer`.
2. Crear una rama para la tarea.
3. Implementar los cambios.
4. Ejecutar las pruebas correspondientes.
5. Realizar commits atómicos.
6. Integrar la funcionalidad en `developer` mediante Pull Request.
7. Incorporar a `main` las versiones estables.

### Convención de commits

Se utilizará Conventional Commits:

| Tipo | Uso |
|---|---|
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de errores |
| `refactor` | Reestructuración del código |
| `style` | Cambios de formato o estilos |
| `test` | Incorporación o modificación de pruebas |
| `docs` | Documentación |
| `chore` | Configuración y mantenimiento |

Ejemplos:

```bash
git commit -m "feat: add menu page"
git commit -m "fix: correct cart quantity calculation"
git commit -m "test: add cart component tests"
git commit -m "docs: update project documentation"
```

---

## 8. Arquitectura prevista

La aplicación se organizará por funcionalidades, separando la experiencia pública del panel administrativo.

Estructura objetivo:

```text
src/
├── styles/
│   ├── abstracts/
│   ├── base/
│   ├── animations/
│   └── styles.scss
│
└── app/
    ├── core/
    │   ├── services/
    │   ├── guards/
    │   ├── interceptors/
    │   └── models/
    │
    ├── shared/
    │   ├── components/
    │   ├── directives/
    │   └── pipes/
    │
    └── features/
        ├── storefront/
        │   ├── layouts/
        │   ├── home/
        │   ├── menu/
        │   ├── taco-builder/
        │   ├── reservations/
        │   ├── cart/
        │   ├── checkout/
        │   ├── reviews/
        │   └── legal/
        │
        └── admin/
            ├── layouts/
            ├── auth/
            ├── dashboard/
            ├── products/
            ├── orders/
            ├── availability/
            └── settings/
```

**Nota:** esta estructura representa la arquitectura objetivo. No todas estas carpetas ni funcionalidades están implementadas todavía.

### Responsabilidad de cada capa

- `core`: servicios globales, modelos, guards e interceptores.
- `shared`: componentes, directivas y pipes reutilizables.
- `storefront`: funcionalidades de la tienda pública.
- `admin`: funcionalidades del panel de administración.
- `styles`: sistema de estilos global y recursos visuales.

---

## 9. Seguridad y archivos sensibles

Los archivos de entorno y las credenciales no deben subirse al repositorio.

El `.gitignore` contempla:

```gitignore
.env
.env.*
!.env.example
```

Reglas generales:

- No incluir contraseñas ni claves privadas en el código.
- No subir archivos `.env`.
- Utilizar variables de entorno para la configuración sensible.
- Mantener las credenciales fuera del control de versiones.

---

## 10. Estado del proyecto

### Completado

- [x] Creación del repositorio Git.
- [x] Inicialización de Angular 21.
- [x] Configuración standalone.
- [x] Configuración SSR.
- [x] Integración de SCSS.
- [x] Integración de Tailwind CSS 4.
- [x] Configuración de Vitest.
- [x] Configuración de Playwright.
- [x] Configuración de Prettier.
- [x] Configuración de `.gitignore`.
- [x] Configuración inicial de Git y GitHub.
- [x] Creación de las ramas `main` y `developer`.
- [x] Validación inicial de build y tests.

### Próximos pasos

- [ ] Definir la arquitectura definitiva de carpetas.
- [ ] Configurar los estilos globales y design tokens.
- [ ] Crear los layouts de storefront y administración.
- [ ] Configurar las rutas y lazy loading.
- [ ] Implementar la primera funcionalidad.

---

## 11. Documentación del proyecto

Este README recoge la configuración general y las instrucciones necesarias para trabajar con el frontend.

La documentación técnica detallada se desarrollará progresivamente en la **GitHub Wiki**, donde se documentarán arquitectura, funcionalidades, componentes, decisiones técnicas, flujos de trabajo y testing.

---

**Le Bastardo | Frontend**  
Desarrollado por QuadStack Solutions.