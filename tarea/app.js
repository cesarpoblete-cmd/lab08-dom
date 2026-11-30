const formLibro = document.querySelector("#form-libro");
const tituloLibro = document.querySelector("#titulo-libro");
const precioLibro = document.querySelector("#precio-libro");
const vistaPrevia = document.querySelector("#vista-previa");
const mensaje = document.querySelector("#mensaje");
const listaLibros = document.querySelector("#lista-libros");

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