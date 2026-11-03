# Tarera · Acceso a Datos 26-27

Repositorio de prácticas de **Acceso a Datos** con una aplicación **Spring Boot + Thymeleaf**
y una réplica estática de sus vistas publicada en **GitHub Pages**.

## Demo publicada

La web estática vive en la carpeta [`docs/`](docs/) y se despliega automáticamente con
GitHub Actions:

**https://alejandroacostadam-droid.github.io/Tarera/**

Incluye:

| Página | Contenido |
| --- | --- |
| `index.html` | Presentación del proyecto y del código de los controladores |
| `pruebas.html` | Réplica de `GET /pruebas` (`Título`, `Pepe`, `Gomez`) |
| `contacto.html` | Réplica de `GET /contacto` (`hola desde spring mvc`) |
| `404.html` | Página de error para rutas inexistentes |

> GitHub Pages solo sirve archivos estáticos. La aplicación Java no se ejecuta allí:
> la carpeta `docs/` reproduce el HTML que generaría el servidor.

## Activar GitHub Pages (una sola vez)

El workflow ya está en `.github/workflows/pages.yml`. Solo hay que habilitar Pages:

1. Entra en **Settings → Pages** del repositorio.
2. En **Build and deployment → Source**, elige **GitHub Actions**.
3. Haz push a `main` (o lanza el workflow manualmente desde **Actions**).

La primera publicación tarda un par de minutos y aparecerá en la pestaña **Actions**.

### Alternativa sin workflow

Si prefieres no usar Actions, en **Settings → Pages** selecciona
**Deploy from a branch → `main` / `/docs`**. La carpeta `docs/` ya incluye un
archivo `.nojekyll` para que GitHub no procese el contenido con Jekyll.

## Probar la demo en local

```bash
python -m http.server 8080 --directory docs
```

Después abre <http://localhost:8080/>.

## Ejecutar la aplicación Spring Boot

```bash
cd "Acceso a datos 26-27/demo"

# Windows
mvnw.cmd spring-boot:run

# macOS / Linux
./mvnw spring-boot:run
```

Rutas disponibles:

- <http://localhost:8080/pruebas>
- <http://localhost:8080/contacto>

## Estructura del proyecto

```
.
├── .github/workflows/pages.yml   # Despliegue automático en GitHub Pages
├── docs/                         # Sitio estático publicado
│   ├── index.html
│   ├── pruebas.html
│   ├── contacto.html
│   ├── 404.html
│   └── styles.css
├── Acceso a datos 26-27/
│   └── demo/                     # Aplicación Spring Boot + Thymeleaf
└── LICENSE                       # Unlicense
```

## Nota sobre `/contacto`

El controlador `Practica2.java` devuelve la plantilla `contacto`, pero
`src/main/resources/templates/contacto.html` aún no existe en el proyecto Maven.
La demo estática muestra el resultado esperado; para que la aplicación real
responda en esa ruta hay que crear esa plantilla.
