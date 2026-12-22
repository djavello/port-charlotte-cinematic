# Recuperación y producción

## Reproducir la edición aprobada

Usa Node.js 22, npm, Python 3.11 o posterior y GitHub CLI con una cuenta autorizada para el archivo de medios. Ejecuta estos comandos en la raíz del repositorio.

```sh
npm test
python scripts/restaurar.py montaje
node scripts/verificar.cjs --medios
npm install
npm run studio
```

El paquete de montaje incluye las vistas, máscaras, logotipo, retrato y mezcla estéreo. El restaurador compara el SHA-256 de cada ZIP con el manifiesto privado y se detiene si una copia local tiene contenido diferente. La carpeta local `public/` es la que lee Remotion y queda excluida de Git.

| Grupo | Contenido |
| --- | --- |
| montaje | Recursos de Remotion y mezcla Atlas-Boat.wav |
| originales | 50 fotografías WebP en photos/ |
| audio | Locución, pista musical y marcas de voz |
| pruebas | Pilotos, comparativa y borrador |
| todo | Los cuatro grupos |

Para trabajar sin conexión con una copia de los ZIP y PAQUETES.txt, usa `python scripts/restaurar.py todo --local "ruta/a/paquetes"`.

## Exportación

Ejecuta `npm run render`. Remotion 4.0.550 procesa la composición Tour con un solo proceso de renderizado y guarda el video sin audio en `temp/TourMaster.mp4`. FFmpeg incorpora la mezcla a 256 kb/s y guarda `out/8124_Tecumseh_Circle.mp4`. En Windows x64 se utiliza el ejecutable de Remotion. En otros sistemas debe existir ffmpeg en PATH. La exportación se detiene si ya existe el archivo de salida.

La suma publicada corresponde al MP4 original. Una nueva codificación puede producir bytes distintos. Comprueba la apertura, los rótulos sobre el interior, la sincronía del muelle y el teléfono al cierre antes de distribuir otra versión.

## Profundidad opcional

Para recalcular las máscaras en una copia de trabajo limpia, restaura los originales y coloca los pesos locales de Depth Anything V2 Small en `model/`. Instala PyTorch, Transformers, NumPy y Pillow en un entorno aislado y ejecuta `python prepare_depth.py`. El proceso omite las fotos que ya tienen la segunda máscara. Conserva los recursos de marca y audio del paquete de montaje para la exportación.

La música figura con Content ID en la ficha original. Conserva el comprobante de licencia junto a los documentos privados de producción.
