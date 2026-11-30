# Tarea: Mi componente interactivo

## Componente elegido
Lista de tareas interactiva que permite registrar tareas nuevas con su nivel de prioridad y eliminarlas individualmente de la pantalla.

## Codigo principal
```js
class Tarea {
  constructor(titulo, prioridad) {
    this.titulo = titulo;
    this.prioridad = prioridad;
  }

  descripcion() {
    return `${this.titulo} [Prioridad: ${this.prioridad}] `;
  }
}

const formTarea = document.querySelector("#form-tarea");
const inputTitulo = document.querySelector("#input-titulo");
const selectPrioridad = document.querySelector("#select-prioridad");
const listaTareas = document.querySelector("#lista-tareas");

function agregarTareaDOM(tareaObj) {
  const li = document.createElement("li");
  li.textContent = tareaObj.descripcion();

  const btnBorrar = document.createElement("button");
  btnBorrar.textContent = "Borrar";
  btnBorrar.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(btnBorrar);
  listaTareas.appendChild(li);
}

formTarea.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nuevaTarea = new Tarea(inputTitulo.value, selectPrioridad.value);
  agregarTareaDOM(nuevaTarea);
  inputTitulo.value = "";
});
```

## Pruebas realizadas

| Accion | Resultado esperado | Cumple (Si/No) |
|--------|--------------------|----------------|
| Cargar la pagina inicial | Se muestran las 2 tareas de prueba con su boton Borrar | Si |
| Escribir tarea y dar clic en Agregar | Se agrega la nueva tarea a la lista sin recargar la pagina | Si |
| Hacer clic en el boton Borrar de una tarea | Se elimina unicamente esa tarea de la lista en pantalla | Si |

## Por que disene asi mi clase
Elegi los atributos `titulo` y `prioridad` porque representan la informacion esencial para organizar cualquier pendiente de forma clara. Cree el metodo `descripcion()` para encapsular el formato del texto en un solo lugar y evitar repetir concatenaciones cada vez que se dibuja un elemento en el DOM.