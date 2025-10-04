import Contacto from "./contacto.js";

const agenda = [];

const txtId = document.getElementById("identificacion");
const txtNombre = document.getElementById("nombre");
const txtApellido = document.getElementById("apellido");
const txtCorreo = document.getElementById("correo");
const txtCelular = document.getElementById("celular");
const cuerpoTabla = document.getElementById("cuerpoTabla");

document.getElementById("btnAgregar").addEventListener("click", () => {
  const id = txtId.value.trim();
  const nombre = txtNombre.value.trim();
  const apellido = txtApellido.value.trim();
  const correo = txtCorreo.value.trim();
  const celular = txtCelular.value.trim();

  if (id === "" || nombre === "" || apellido === "" || correo === "" || celular === "") {
    return;
  }

  let existe = false;
  for (let i = 0; i < agenda.length; i++) {
    if (agenda[i].identificacion === id) {
      existe = true;
      break;
    }
  }
  if (existe) {
    alert("contacto existente");
    return;
  }

  const nuevo = new Contacto(id, nombre, apellido, correo, celular);
  agenda.push(nuevo);

  cuerpoTabla.innerHTML = "";
  for (let i = 0; i < agenda.length; i++) {
    const c = agenda[i];
    const fila = "<tr><td>" + c.identificacion + "</td><td>" + c.nombre + "</td><td>" + c.apellido + "</td><td>" + c.correo + "</td><td>" + c.celular + "</td></tr>";
    cuerpoTabla.innerHTML += fila;
  }

  alert("Contacto agregado.");
});

document.getElementById("btnConsultar").addEventListener("click", () => {
  const id = txtId.value.trim();
  if (id === "") {
    alert("Ingrese la identificacion");
    return;
  }

  let encontrado = null;
  for (let i = 0; i < agenda.length; i++) {
    if (agenda[i].identificacion === id) {
      encontrado = agenda[i];
      break;
    }
  }

  if (encontrado) {
    txtNombre.value = encontrado.nombre;
    txtApellido.value = encontrado.apellido;
    txtCorreo.value = encontrado.correo;
    txtCelular.value = encontrado.celular;
    alert("Contacto encontrado.");
  } else {
    alert("No existe un contacto");
  }
});

document.getElementById("btnActualizar").addEventListener("click", () => {
  const id = txtId.value.trim();
  const nombre = txtNombre.value.trim();
  const apellido = txtApellido.value.trim();
  const correo = txtCorreo.value.trim();
  const celular = txtCelular.value.trim();

  if (id === "") {
    alert("Ingrese la identificacion a actualizar.");
    return;
  }

  let indice = -1;
  for (let i = 0; i < agenda.length; i++) {
    if (agenda[i].identificacion === id) {
      indice = i;
      break;
    }
  }

  if (indice === -1) {
    alert("No existe ");
    return;
  }

  agenda[indice].nombre = nombre;
  agenda[indice].apellido = apellido;
  agenda[indice].correo = correo;
  agenda[indice].celular = celular;

  cuerpoTabla.innerHTML = "";
  for (let i = 0; i < agenda.length; i++) {
    const c = agenda[i];
    const fila = "<tr><td>" + c.identificacion + "</td><td>" + c.nombre + "</td><td>" + c.apellido + "</td><td>" + c.correo + "</td><td>" + c.celular + "</td></tr>";
    cuerpoTabla.innerHTML += fila;
  }

  alert("Contacto actualizado.");
});

document.getElementById("btnEliminar").addEventListener("click", () => {
  const id = txtId.value.trim();
  if (id === "") {
    alert("Ingrese la identificacion a eliminar.");
    return;
  }

  let indice = -1;
  for (let i = 0; i < agenda.length; i++) {
    if (agenda[i].identificacion === id) {
      indice = i;
      break;
    }
  }

  if (indice === -1) {
    alert("No existe ");
    return;
  }

  agenda.splice(indice, 1);

  cuerpoTabla.innerHTML = "";
  for (let i = 0; i < agenda.length; i++) {
    const c = agenda[i];
    const fila = "<tr><td>" + c.identificacion + "</td><td>" + c.nombre + "</td><td>" + c.apellido + "</td><td>" + c.correo + "</td><td>" + c.celular + "</td></tr>";
    cuerpoTabla.innerHTML += fila;
  }

  txtNombre.value = "";
  txtApellido.value = "";
  txtCorreo.value = "";
  txtCelular.value = "";

  alert("Contacto eliminado.");
});