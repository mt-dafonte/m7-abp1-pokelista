# Vue 3 + Vite
# MÓDULO 7 - ABP1
# Componentes y su ciclo de vida en Vue

María Teresa de la Fuente C.

Ruta de repositorio: https://github.com/mt-dafonte/m7-abp1-pokelista


---

Aplicación web realizada con **Vue 3 + Vite** y **Vuetify 3** que muestra una lista de Pokémon con su imagen, tipo y descripción. La aplicación utiliza componentes reutilizables y muestra los datos dinámicamente a través de **props**.

---

## 🛠 Tecnologías utilizadas
- Vue 3
- Vuetify 3
- Vite
- HTML5 / CSS3

## 📝 Funcionalidades

- Mostrar un listado de Pokémon con:
  - Imagen
  - Nombre
  - Tipo
  - Descripción
- Los datos de los Pokémon están definidos en App.vue como un arreglo de objetos y se pasan a los componentes mediante props.
- Uso de componentes reutilizables:
  - `PokeCard.vue` → tarjeta individual de Pokémon
  - `PokeList.vue` → lista de tarjetas
- La aplicación es completamente reusable y escalable, permitiendo agregar más Pokémon fácilmente.
- Las tarjetas (PokeCard) tienen fondo blanco, altura uniforme y se ajustan al grid responsivo.
- Grid responsive usando Vuetify (`v-row` y `v-col`), adaptable a móvil, tablet y escritorio.
- Fondo de la página: patrón de Pokéballs repetido y responsive.


---

## 📂 Estructura del proyecto
```bash
/public
└─ pokebola.png
/src
├─ components
│ ├─ PokeCard.vue
│ └─ PokeList.vue
├─ App.vue
├─ main.js
└─ style.css
.gitignore
index.html
package-lock.json
package.json
README.md
vite.config.js
```


---
## ⚡ Requisitos

- Node.js >= 16.x
- npm >= 8.x

---

## Instalación y Ejecución Local

### Instalar dependencias
- cd PokeLista
- npm install

### Ejecutar el servidor de desarrollo
- npm run dev

### Abrir en navegador
- Por defecto estará disponible en http://localhost:5173/ (o puerto indicado por Vite)


