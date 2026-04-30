# Borde Vivo

Este es el repositorio del sitio web vitrina para el proyecto de título "Borde Vivo".

## Cómo editar el sitio

El sitio está diseñado para que no necesites saber programar en React para cambiar los textos, imágenes o archivos descargables. 

**Toda la información del sitio vive en un solo archivo:**
📁 `src/content/site.ts`

Para editar:
1. Abre el archivo `src/content/site.ts` en tu editor.
2. Sigue las instrucciones comentadas en español en la parte superior del archivo.
3. Puedes cambiar los textos entre comillas, agregar nuevos elementos a las listas copiando y pegando los bloques `{ ... }`, o cambiar las imágenes referenciadas.
4. Para subir nuevos descargables, guárdalos en la carpeta `public/downloads/` y luego actualiza el enlace (`href`) correspondiente en la sección `repository` dentro de `site.ts`.
5. Para cambiar las imágenes, guárdalas en `src/assets/` y actualiza los import al inicio de `site.ts`.

## Desarrollo

Para correr el sitio localmente:

```bash
npm install
npm run dev
```

Para construir la versión final para producción:

```bash
npm run build
```
