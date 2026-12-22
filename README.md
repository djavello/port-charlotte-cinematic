# Port Charlotte · 8124 Tecumseh Circle

Un minuto de vida junto al canal en Port Charlotte, Florida. El recorrido abre sobre el muelle y la piscina, entra en la casa y vuelve al agua para mostrar la terraza y el elevador de embarcaciones.

**[Descargar el video final](https://github.com/djavello/port-charlotte-cinematic/releases/download/v1.0.0/8124_Tecumseh_Circle.mp4)** · [Versión 1.0.0](https://github.com/djavello/port-charlotte-cinematic/releases/tag/v1.0.0) · [Planos y narración](docs/MONTAJE.md)

<img src="docs/portada.jpg" width="324" alt="Vista del canal y la piscina con la presentación de Mato Realty">

| Producción | Detalle |
| --- | --- |
| Propiedad | [8124 Tecumseh Circle en Zillow](https://www.zillow.com/homedetails/8124-Tecumseh-Cir-Pt-Charlotte-FL-33981/2074413911_zpid/) · MLS A12098345 |
| Presentación | Mato Realty · Becky y Nathalia Mato |
| Formato | Vertical 1080 × 1920 · 30 fps · 60 segundos · H.264 y AAC |
| Fotografía | 50 imágenes de origen · 28 seleccionadas · 29 planos con dos vistas |
| Voz | Inglés · Kokoro · Michael |
| Música | [Cinematic Corporate](https://pixabay.com/music/corporate-cinematic-corporate-645572/) de AtlasAudio |

## Del anuncio al montaje

La URL de Zillow en `property.json` identifica la fuente de esta edición. El catálogo conserva el orden de las imágenes originales y describe cada encuadre. El montaje utiliza copias locales autorizadas para que un cambio en la galería del anuncio no altere los planos. La ficha de producción señala posible amueblado virtual en la foto 12.

En `PropertyTour.jsx`, la vista superior combina la foto con dos máscaras de profundidad. La inferior muestra una segunda perspectiva. El bloque de apertura ocupa los primeros 4,3 segundos y el contacto de Mato Realty aparece desde el segundo 54,9.

## Revisar y editar

Con Node.js 22 o compatible, ejecuta `npm test` desde la raíz para comprobar los tiempos y las referencias del montaje sin descargar imágenes. El archivo `edit60.json` define los cortes definitivos. El plan preliminar y los tiempos de voz están en `plan.json`.

Para editar con las fotos y el audio, sigue la [guía de producción](docs/PRODUCCION.md). Los materiales de trabajo se conservan en un archivo privado. El video terminado se descarga desde la versión pública y su suma de verificación figura en [SHA256SUMS.txt](SHA256SUMS.txt).

La publicación documenta la producción original. Consulta la ficha inmobiliaria para conocer la disponibilidad actual. Los derechos de las fotos, la música, el retrato y la marca corresponden a sus titulares. La publicación del video no concede permiso para reutilizar esos materiales por separado.
