# INSTRUCTIVO — Landing Page PodologíaIntegral

---

## ÍNDICE

1. [Abrir el proyecto](#1-abrir-el-proyecto)
2. [Ver la página en vivo](#2-ver-la-página-en-vivo)
3. [Estructura del proyecto](#3-estructura-del-proyecto)
4. [Cómo cambiar textos](#4-cómo-cambiar-textos)
5. [Cómo cambiar imágenes](#5-cómo-cambiar-imágenes)
6. [Cómo agregar videos de YouTube](#6-cómo-agregar-videos-de-youtube)
7. [Páginas recomendadas](#7-páginas-recomendadas)
8. [Subir cambios (Deploy)](#8-subir-cambios-deploy)

---

## 1. Abrir el proyecto

- Abrí **Visual Studio Code**
- `File > Open Folder` → seleccioná `C:\Pagina Web podologia`
- O directamente: click derecho en la carpeta → **"Open with Code"**

---

## 2. Ver la página en vivo

Hacé **doble click** en el archivo `dev.bat` (está en la carpeta del proyecto).
Se abre una terminal y el servidor arranca solo.

Abrí **http://localhost:5173** en Chrome/Edge.

Para **detener**: cerrá la terminal o presioná `Ctrl + C`.

---

## 3. Estructura del proyecto

```
C:\Pagina Web podologia\
├── dev.bat              # Doble click para ver la pagina
├── deploy.bat           # Doble click para subir cambios a GitHub + Vercel
├── build.bat            # Doble click para generar archivos de produccion
├── src/
│   ├── data.ts          # TODO el contenido editable (textos, imagenes, videos)
│   └── components/      # Cada seccion de la pagina en un archivo separado
│       ├── Hero.tsx
│       ├── Services.tsx
│       ├── BeforeAfter.tsx
│       ├── VideoShowcase.tsx
│       ├── Gallery.tsx
│       ├── Testimonials.tsx
│       ├── FAQ.tsx
│       ├── Contact.tsx
│       ├── Footer.tsx
│       ├── Navbar.tsx
│       └── FloatingWhatsApp.tsx
```

---

## 4. Cómo cambiar textos

Abrí el archivo `src/data.ts`. Ahí está **todo**:

- **Servicios** → líneas 3–34
- **Antes y Después** → líneas 36–55
- **Videos** → líneas 57–82
- **Galería** → líneas 84–93
- **Testimonios** → líneas 95–120
- **Preguntas Frecuentes** → líneas 122–153

Para cambiar un texto, solo editá lo que está entre comillas y guardá el archivo.
La página se actualiza sola en el navegador.

---

## 5. Cómo cambiar imágenes

### Opción 1: ImgBB (recomendada, gratis, sin registro)

1. Andá a **https://imgbb.com**
2. Subí la foto
3. Copiá el **"URL directa"** (termina en `.jpg` o `.png`)
4. En `src/data.ts`, reemplazá la URL de la imagen que quieras cambiar

### Opción 2: Cloudinary (gratis, necesita registro)

1. Andá a **https://cloudinary.com**
2. Creá cuenta gratis
3. Subí las imágenes
4. Copiá la URL que te da Cloudinary

### Dónde reemplazar las URLs:

- **Galería** → `galleryImages` (líneas 84–93)
- **Antes/Después** → `beforeAfter` (líneas 36–55)
- **Hero** → `src/components/Hero.tsx` línea 16

---

## 6. Cómo agregar videos de YouTube

En `src/data.ts`, en la sección `videos`:

```ts
{
  id: 1,
  type: 'youtube',          // Cambiar de 'upload' a 'youtube'
  src: 'dQw4w9WgXcQ',       // Solo el ID del video, NO la URL completa
  thumbnail: '',             // Se genera automaticamente
  title: 'Nombre del video',
}
```

> **¿Cómo sacar el ID de YouTube?**
> URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
> El ID es: `dQw4w9WgXcQ` (lo que va después de `v=`)

Si querés mantener un video subido (`.mp4`), dejá `type: 'upload'` y poné la URL directa en `src`.

---

## 7. Páginas recomendadas

| Para | Página | Por qué |
|------|--------|---------|
| Subir imágenes | https://imgbb.com | Gratis, sin registro, te da link directo |
| Subir imágenes | https://cloudinary.com | Gratis, más profesional |
| Videos | https://youtube.com | Subís una vez, linkeas desde la web |
| Dominio propio | https://nic.ar | Para comprar .com.ar |
| Deploy automático | https://vercel.com | Ya conectado con GitHub |

---

## 8. Subir cambios (Deploy)

Después de editar textos, imágenes o videos:

1. Guardá todos los archivos
2. Hacé **doble click** en `deploy.bat`
3. Se abre una terminal, sube todo a GitHub solo
4. Vercel detecta el cambio y deploya automático (1–2 minutos)
5. La página se actualiza en **https://podologia-landing.vercel.app**

> Si querés cambiar el mensaje del commit, abrí `deploy.bat` con bloc de notas y editá la línea del `git commit`.

---

## ¿Problemas?

Si la página no se ve bien o tenés dudas, revisá:
- Que el servidor esté corriendo (terminal con `dev.bat`)
- Que los links de imágenes sean correctos (probá pegarlos en el navegador)
- Que el ID de YouTube sea solo el código, no la URL entera