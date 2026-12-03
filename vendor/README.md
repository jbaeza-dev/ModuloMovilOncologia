# Dependencias incluidas en el repositorio

## `xlsx-0.20.3.tgz` (SheetJS Community Edition)

- **Uso:** la app móvil genera y muestra la planilla de reportes (`apps/mobile/src/features/reports/report-xlsx.ts`).
- **Por qué está aquí:** SheetJS ya no publica en npm; su vía oficial es `https://cdn.sheetjs.com`. Si ese sitio no responde, `pnpm install` falla y la app no se puede compilar. Incluir el archivo es la alternativa que la propia documentación de SheetJS recomienda («vendoring»).
- **Origen:** `https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz`
- **Integridad (SHA-512):** `sha512-oLDq3jw7AcLqKWH2AhCpVTZl8mf6X2YReP+Neh0SJUzV/BdZYjth94tG5toiMB1PPrYtxOCfaoUCkvtuH+3AJA==` (el mismo valor que registra `pnpm-lock.yaml`).
- **Licencia:** Apache 2.0, incluida dentro del archivo (`package/LICENSE`).

### Actualizar a otra versión

1. Descargar `https://cdn.sheetjs.com/xlsx-<versión>/xlsx-<versión>.tgz` en esta carpeta y borrar el anterior.
2. Cambiar la ruta en `apps/mobile/package.json` (`"xlsx": "file:../../vendor/xlsx-<versión>.tgz"`).
3. Ejecutar `pnpm install`, revisar el cambio de `pnpm-lock.yaml` y actualizar el hash de este archivo.
