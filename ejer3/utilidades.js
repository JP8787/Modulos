export function categoriaIMC(imc) {

  if (imc < 18.5) {
    return "bajo peso";
  } else if (imc >= 18.5 && imc <= 24.9) {
    return "normal";
  } else if (imc >= 25 && imc <= 29.9) {
    return "Sobrepeso";
  } else if (imc >= 30) {
    return "obesidad";
  }
}