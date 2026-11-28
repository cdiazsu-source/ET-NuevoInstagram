# Portal de lanzamiento Instagram — UIFCE · UNAL Sede Bogotá

Sitio estático (HTML5 + CSS3 + JS vanilla, sin build) que sirve como `link in bio` oficial y manual de gobernanza del perfil de Instagram de la Unidad de Informática de la Facultad de Ciencias Económicas.

```
index.html
css/styles.css
js/app.js
assets/avatar-uifce.svg   (marcador de posición)
```

## Probar localmente

```powershell
python -m http.server 8080
```

Abrir <http://localhost:8080>. También funciona abriendo `index.html` directamente (la copia al portapapeles usa un método alterno fuera de HTTPS).

## Despliegue

**GitHub Pages:** subir el contenido a un repositorio → *Settings → Pages → Deploy from branch → `main` / `(root)`*.
**Servidor institucional FCE:** copiar la carpeta completa al directorio público del servidor web (Apache/Nginx/IIS). No requiere backend.

## Variables a personalizar antes de salir a producción

| Qué | Dónde | Valor actual |
|---|---|---|
| URL del nuevo perfil | `index.html`, botón `#cta-instagram` (`href`) y ficha de registro | `#` / `URL_NUEVO_INSTAGRAM_UIFCE` |
| URL pública del sitio | `index.html`: `canonical`, `og:url`, `og:image` | `https://SITE_URL/` |
| Imagen OpenGraph | `og:image` → PNG/JPG 1200×630 px | `assets/avatar-uifce.svg` |
| Avatar oficial | Reemplazar `assets/avatar-uifce.svg` por la marca nominativa de Unimedios (180×180, fondo plano) | Marcador de posición |
| Handle definitivo | Mockup, tarjeta y ficha de registro | `@uifce_unal` (propuesta) |
| Correo de contacto | Footer | `CORREO_UIFCE@unal.edu.co` |
| Datos del responsable | Ficha de registro (campos entre corchetes) | Placeholders |
| Insignia de estado | Hero: «Cuenta Oficial Verificada · En proceso de registro…» | Actualizar cuando el registro se complete |

## Notas

- Las URLs institucionales (`unal.edu.co`, `fce.unal.edu.co`, `identidad.unal.edu.co`, `solicitudes.unal.edu.co`, `solicitudesunimedios.unal.edu.co`) se tomaron del encargo; confirme que estén vigentes.
- La biografía modelo mide ≤ 150 caracteres (límite de Instagram); la página muestra el conteo.
- Para exportar el protocolo a PDF use *Imprimir → Guardar como PDF*: la hoja de estilos de impresión oculta navegación y botones.
- Las tipografías Ancizar Sans/Serif se cargan desde Google Fonts, con respaldo a fuentes del sistema.
