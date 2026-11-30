# Bitacora de JavaScript interactivo 
Laboratorio 08: JavaScript Interactivo - DOM, Eventos y Objetos. 
Navegador usado: (Microsoft Edge) 
## Ejercicio 2: Seleccionar y modificar el DOM 
| Instruccion | Que cambio en la pantalla | Se mantiene al recargar (Si/No) | 
| ------------- | --------- | ----------- | 
| textContent desde app.js | El texto del título principal (#titulo) cambió a "Hola TECSUP"| si| 
| style.color | El color de la letra del título cambió a azul| si| 

## Ejercicio 3: Evento click
| Tipo de evento | Que accion lo dispara | Cuanto suma por accion | 
|----------------|-----------------------|------------------------| 
| click | Presionar y soltar una vez el botón izquierdo del mouse sobre el botón Sumar 1.| 1 por cada clic| 
| dblclick | Hacer doble clic rápido con el mouse sobre el botón Sumar 1| 1 (por cada doble clic)| 
| mouseover | Pasar el cursor del mouse por encima del botón Sumar 1, sin necesidad de hacer clic| 1 cada vez que el puntero entra en el area del boton

 evento.type: Muestra el nombre del evento que se disparó en ese momento (por ejemplo, "clic").
  evento.target: Muestra la etiqueta HTML exacta sobre la que ocurrió la acción (el elemento button id="btnSumar")


## Ejercicio 4: Eventos input y submit 
| Prueba | Que paso en la pantalla | Se recargo la pagina (Si/No) | 
|--------|-------------------------|------------------------------| 
| Escribir en el campo nombre |Aparece el texto "Hola, [tu nombre]" en tiempo real debajo del cuadro| no| 
| Enviar sin preventDefault | El formulario se envía rápido y se borran los datos escritos| si| 
| Enviar con preventDefault, correo sin @ | Muestra el mensaje en rojo: "Correo no valido: falta @"| no| 
| Enviar con preventDefault, correo con @ | Muestra el mensaje normal: "Enviado: [tu correo]"| no| 

## Ejercicio 5: Clases y objetos 

| Objeto | nombre | precio | conDescuento(0.25) | 
|--------|--------|--------|--------------------| 
| laptop | Laptop| 2500| 1875| 
| mouse | Mouse| 45| 33.75| 
| teclado | Teclado| 120| 90| 
