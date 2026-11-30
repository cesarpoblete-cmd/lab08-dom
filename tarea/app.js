class Tarea {
  constructor(titulo, prioridad) {
    this.titulo = titulo;
    this.prioridad = prioridad;
  }

  descripcion() {
    return `${this.titulo} [Prioridad: ${this.prioridad}] `;
  }
}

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

// Objetos iniciales de prueba
const t1 = new Tarea("Terminar laboratorio 08", "Alta");
const t2 = new Tarea("Subir cambios a GitHub", "Media");
agregarTareaDOM(t1);
agregarTareaDOM(t2);