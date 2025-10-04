export function nivelRiesgo(edad, tieneEnfermedades) {
  if (edad > 60 || tieneEnfermedades) {
    return "alto riesgo";
  } else if (edad >= 40 && edad <= 60 && tieneEnfermedades) {
    return "riesgo moderado";
  } else {
    return "bajo riesgo";
  }
}