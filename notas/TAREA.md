# Tarea: Mi componente interactivo

## Componente elegido
Catalogo interactivo de libros adaptado a partir de los Ejercicios 2 al 5, con vista previa al escribir, validacion de formulario y creacion de objetos en pantalla.

## Codigo principal
```js
class Libro {
  constructor(titulo, precio) {
    this.titulo = titulo;
    this.precio = precio;
  }

  conDescuento(pct) {
    return this.precio * (1 - pct);
  }

  descripcion() {
    return this.titulo + " - S/ " + Number(this.precio).toFixed(2);
  }
}

const libro1 = new Libro("Cien años de soledad", 65);
const libro2 = new Libro("El principito", 35);
const libro3 = new Libro("Don Quijote", 80);

const libros = [libro1, libro2, libro3];

libros.forEach((libro) => {
  const li = document.createElement("li");
  li.textContent = libro.descripcion();
  listaLibros.appendChild(li);
});

tituloLibro.addEventListener("input", () => {
  vistaPrevia.textContent = "Escribiendo: " + tituloLibro.value;
});

formLibro.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (tituloLibro.value === "" || precioLibro.value <= 0) {
    mensaje.textContent = "Error: escribe un titulo y un precio valido";
    mensaje.classList.add("error");
  } else {
    const nuevoLibro = new Libro(tituloLibro.value, precioLibro.value);
    const li = document.createElement("li");
    li.textContent = nuevoLibro.descripcion();
    listaLibros.appendChild(li);

    mensaje.textContent = "Agregado: " + nuevoLibro.titulo;
    mensaje.classList.remove("error");
    tituloLibro.value = "";
    precioLibro.value = "";
    vistaPrevia.textContent = "";
  }
});
```

## Pruebas realizadas

| Accion | Resultado esperado | Cumple (Si/No) |
|--------|--------------------|----------------|
| Cargar la pagina inicial | Se muestran los 3 libros iniciales con su precio formateado | Si |
| Escribir en el campo titulo | Aparece el texto "Escribiendo: [titulo]" en tiempo real | Si |
| Enviar formulario vacio o precio 0 | Muestra mensaje en rojo sin recargar la pagina | Si |
| Enviar libro con titulo y precio valido | Se agrega el nuevo libro a la lista en pantalla | Si |

## Por que disene asi mi clase
Use los atributos `titulo` y `precio` siguiendo la estructura de la clase `Producto` vista en clase, ya que permiten identificar cada libro y calcular descuentos facilmente con el metodo `conDescuento(pct)`. El metodo `descripcion()` formatea el texto en soles para mostrarlo directamente en la lista del HTML.