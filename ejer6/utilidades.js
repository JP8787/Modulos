export function esElegibleParaPrestamo(salario, puntajeCredito) {
  let mensaje;

  if (salario > 3000000 && puntajeCredito > 650) {
    mensaje = "Elegible para prestamo";
  } else {
    mensaje = "No elegible para prestamo";
  }

  return mensaje;
}
