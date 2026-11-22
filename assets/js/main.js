/* =========================================================
   Tasky — Kanban con Drag & Drop y localStorage
   Estado de la app: un array de tareas
   { id, titulo, prioridad, estado }
   ========================================================= */

const CLAVE = "tasky-tareas";
const ESTADOS = ["pendiente", "progreso", "hecho"];
const COLORES = { baja: "#A8F0D1", media: "#FFE08A", alta: "#FF9AB8" };

const ejemplo = [
  { id: 1, titulo: "Terminar el README del portfolio", prioridad: "alta", estado: "progreso" },
  { id: 2, titulo: "Practicar 3 ejercicios de bucles", prioridad: "media", estado: "pendiente" },
  { id: 3, titulo: "Subir el proyecto a GitHub Pages", prioridad: "baja", estado: "pendiente" },
  { id: 4, titulo: "Instalar Git y configurar mi usuario", prioridad: "media", estado: "hecho" }
];

function cargar() {
  try { return JSON.parse(localStorage.getItem(CLAVE)) || ejemplo; }
  catch { return ejemplo; }
}
let tareas = cargar();

function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(tareas)); } catch { /* sin almacenamiento */ }
}

// Un pequeño giro distinto para cada tarjeta, siempre el mismo para el mismo id
const giro = id => ((id * 37) % 5 - 2) * 0.4 + "deg";

function render() {
  ESTADOS.forEach(estado => {
    const columna = document.querySelector(`[data-estado="${estado}"]`);
    const lista = columna.querySelector(".lista");
    const deEsteEstado = tareas.filter(t => t.estado === estado);
    columna.querySelector(".cuenta").textContent = deEsteEstado.length;

    lista.innerHTML = deEsteEstado.length
      ? deEsteEstado.map(t => `
        <li class="tarjeta ${estado === "hecho" ? "hecha" : ""}" draggable="true" data-id="${t.id}" style="--color:${COLORES[t.prioridad]};--giro:${giro(t.id)}">
          <p>${escaparHTML(t.titulo)}</p>
          <div class="acciones">
            ${estado !== "pendiente" ? `<button data-accion="izq" aria-label="Mover a la columna anterior">←</button>` : ""}
            ${estado !== "hecho" ? `<button data-accion="der" aria-label="Mover a la columna siguiente">→</button>` : ""}
            <button data-accion="borrar" aria-label="Borrar tarea">✕</button>
          </div>
        </li>`).join("")
      : `<li class="vacia">Soltá una tarjeta acá</li>`;
  });

  const hechas = tareas.filter(t => t.estado === "hecho").length;
  document.getElementById("progresoTexto").textContent = `${hechas} de ${tareas.length} tareas hechas`;
  document.getElementById("progresoBarra").style.width = tareas.length ? `${(hechas / tareas.length) * 100}%` : "0";
  guardar();
}

// Seguridad: nunca insertes texto del usuario como HTML sin escaparlo (evita XSS)
function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

// ---------- Agregar ----------
document.getElementById("formNueva").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("titulo");
  const titulo = input.value.trim();
  if (!titulo) return;
  tareas.push({ id: Date.now(), titulo, prioridad: e.target.prioridad.value, estado: "pendiente" });
  input.value = "";
  render();
});

// ---------- Botones de cada tarjeta ----------
const tablero = document.getElementById("tablero");
tablero.addEventListener("click", e => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;
  const id = Number(boton.closest(".tarjeta").dataset.id);
  const tarea = tareas.find(t => t.id === id);
  const i = ESTADOS.indexOf(tarea.estado);
  if (boton.dataset.accion === "borrar") tareas = tareas.filter(t => t.id !== id);
  if (boton.dataset.accion === "izq") tarea.estado = ESTADOS[i - 1];
  if (boton.dataset.accion === "der") tarea.estado = ESTADOS[i + 1];
  render();
});

// ---------- Drag & Drop ----------
let idArrastrado = null;
tablero.addEventListener("dragstart", e => {
  const tarjeta = e.target.closest(".tarjeta");
  if (!tarjeta) return;
  idArrastrado = Number(tarjeta.dataset.id);
  tarjeta.classList.add("arrastrando");
  e.dataTransfer.effectAllowed = "move";
});
tablero.addEventListener("dragend", () => { idArrastrado = null; render(); });

document.querySelectorAll(".columna").forEach(columna => {
  columna.addEventListener("dragover", e => { e.preventDefault(); columna.classList.add("sobre"); });
  columna.addEventListener("dragleave", () => columna.classList.remove("sobre"));
  columna.addEventListener("drop", e => {
    e.preventDefault();
    columna.classList.remove("sobre");
    const tarea = tareas.find(t => t.id === idArrastrado);
    if (tarea) tarea.estado = columna.dataset.estado;
    render();
  });
});

render();
