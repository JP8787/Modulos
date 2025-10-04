export function esBisiesto(añio) {
  let esBisiesto = false;
  if (añio % 4 === 0) {
    esBisiesto = true;
    if (añio % 100 === 0 && añio % 400 !== 0) {
      esBisiesto = false;
    }
  }

  if (esBisiesto) {
    return "es bisiesto";
  } else {
    return "no es bisiesto";
  }
}