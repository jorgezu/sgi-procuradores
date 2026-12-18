# SGI Procuradores

Sitio web estático de Susana García Idañez, procuradora de los Tribunales en la Región de Murcia.

## Despliegue

- Plataforma: Render Static Site
- Comando de construcción: `sh scripts/build-static.sh`
- Directorio de publicación: `dist`
- Dominio: `sgiprocuradores.com`

El NIF de la titular no se guarda en el repositorio. Render lo proporciona mediante la variable privada `LEGAL_NIF`, y el proceso de construcción lo inserta en las páginas legales antes de publicar `dist`.

El formulario de contacto genera un mensaje mediante `mailto:`; el sitio no almacena datos ni requiere servicios de servidor.
