# TecnoCotiza - Panel de cotización de servicios tecnológicos

## 1. Descripción del proyecto

TecnoCotiza es una aplicación web que permite realizar cotizaciones de servicios tecnológicos de manera sencilla y rápida. El usuario puede seleccionar diferentes servicios, modificar sus cantidades, consultar los valores y obtener el total de su cotización.

## 2. Tecnologías utilizadas

- **HTML5:** estructura de la aplicación.
- **CSS3:** estilos y diseño visual.
- **JavaScript:** funcionamiento, cálculos y validaciones.
- **Bootstrap:** componentes y diseño adaptable.
- **Vite:** herramienta para ejecutar y desarrollar el proyecto.
- **LocalStorage:** almacenamiento de cotizaciones y escenarios en el navegador.

## 3. Funcionalidades principales

- Visualización de un catálogo de servicios tecnológicos.
- Búsqueda de servicios por nombre.
- Filtros por categorías.
- Agregar y eliminar servicios de la cotización.
- Modificar cantidades.
- Cálculo automático del subtotal.
- Aplicación de descuento por cantidades de tres o más unidades.
- Recargo del 15 % por servicio urgente.
- Cálculo del IVA.
- Guardado automático de la cotización.
- Guardado y eliminación de diferentes escenarios para comparar sus totales.
- Limpieza de la cotización.
- Copia del resumen de la cotización.

## 4. Reglas de negocio

1. Cuando un servicio tiene una cantidad de tres o más unidades, se aplica un descuento del 10 % sobre el valor de esas unidades.
2. Cuando se activa el servicio urgente, se aplica un recargo del 15 % sobre el subtotal después del descuento.
3. Se calcula el IVA del 15 % sobre la base con el recargo incluido.

## 5. Almacenamiento de datos

La aplicación utiliza LocalStorage para conservar la cotización, el estado del servicio urgente y los escenarios guardados. De esta manera, la información permanece disponible al actualizar la página en el mismo navegador.

## 6. Instalación y ejecución

Para ejecutar el proyecto localmente:

1. Abrir la carpeta del proyecto en Visual Studio Code.
2. Abrir una terminal.
3. Instalar las dependencias:

```bash
npm install
```

4. Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

5. Abrir en el navegador la dirección local que proporciona Vite.

## 7. Diseño adaptable y accesibilidad

Se utiliza Bootstrap para facilitar la organización de los elementos y adaptar la interfaz a diferentes tamaños de pantalla. También se emplean etiquetas, botones y campos de entrada para facilitar la interacción del usuario.

## 8. Limitaciones del proyecto

La aplicación funciona en el navegador y utiliza almacenamiento local. Por esta razón, los datos no se sincronizan entre diferentes dispositivos ni usuarios. Tampoco cuenta con una base de datos ni un sistema de autenticación.

## 9. Conclusión

El desarrollo de TecnoCotiza permitió aplicar conocimientos de HTML, CSS, JavaScript, Bootstrap y Vite. Mediante esta práctica se implementaron cálculos automáticos, validaciones, almacenamiento local y comparación de escenarios, obteniendo una aplicación web funcional para realizar cotizaciones de servicios tecnológicos.