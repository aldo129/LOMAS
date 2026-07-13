# LOMAS Gym

Sitio web estático del gimnasio **LOMAS**: diseño responsivo, 5 páginas, menú de navegación, imágenes e iconografía SVG, y formulario de registro con validación en JavaScript.

## Páginas

| Página | Archivo | Contenido |
|--------|---------|-----------|
| Inicio | `index.html` | Hero, beneficios y llamado a la acción |
| Nosotros | `nosotros.html` | Historia y equipo de coaches |
| Planes | `planes.html` | Membresías Básico, Plus y Elite |
| Clases | `clases.html` | Clases grupales y horario semanal |
| Registro | `contacto.html` | Formulario de contacto/registro |

## Estructura

```
├── index.html
├── nosotros.html
├── planes.html
├── clases.html
├── contacto.html
├── css/styles.css
├── js/main.js          # Menú móvil y animaciones
└── js/validation.js    # Validación del formulario
```

## Cómo verlo en local

Con Python 3:

```bash
python3 -m http.server 8080
```

Abre [http://localhost:8080](http://localhost:8080).

O simplemente abre `index.html` en el navegador.

## Validación del formulario

En `contacto.html`, JavaScript valida:

- Nombre (obligatorio, solo letras)
- Email (formato válido)
- Teléfono (8–15 dígitos)
- Plan de interés (selección obligatoria)
- Mensaje (opcional, longitud controlada)
- Aceptación de términos

Los errores se muestran al salir del campo y al enviar.

## Despliegue (GitHub Pages)

1. En el repositorio de GitHub: **Settings → Pages**
2. Source: rama `main` (o la rama del PR), carpeta `/ (root)`
3. El sitio quedará en `https://<usuario>.github.io/<repositorio>/`

## Tecnologías

HTML5 · CSS3 · JavaScript (vanilla) · Google Fonts (Bebas Neue, Outfit)
