# RADAC 360 — v6.0

Constructora RADAC S.A. de C.V. — Construimos con excelencia.

## Ejecución
Abrir la carpeta radac360 en VS Code y ejecutar index.html con Live Server. Requiere internet y el proyecto Supabase configurado con las seis consultas anteriores. La URL y clave pública están en supabase.js. Nunca colocar claves secretas ni contraseñas en el repositorio.

## Acceso
Administrador: alias admin o correo corporativo; contraseña creada en Supabase. Cliente de prueba: alias cliente o correo de prueba; contraseña creada en Supabase. No usar la cuenta compartida con información real. El registro externo requiere SMTP personalizado y confirmación de correo.

## Datos
PostgreSQL es la fuente de datos; no se migran registros locales anteriores. El SDK conserva la sesión en el navegador. Los datos se vuelven a consultar al navegar, recuperar foco y guardar operaciones; no se utiliza Realtime. Los apartados y cobros se gestionan mediante RPC. Las imágenes nuevas se cargan al bucket product-images. Los reportes consultan monthly_report del mes actual. El catálogo inicial es referencial.

## Verificación pendiente
Sintaxis JS verificada; no se han probado sesiones reales, llamadas API, concurrencia, carga de imágenes ni correo. Mantener v5 como respaldo. Probar con datos ficticios antes de publicar. La edición de datos y ajuste de stock son operaciones separadas; una puede guardarse aunque falle la otra. Las consultas están sujetas a los límites de filas de Supabase; paginación avanzada pendiente. No se implementan reembolsos ni pagos automáticos.
