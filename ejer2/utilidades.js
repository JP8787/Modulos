export function calcularDescuento(precio) {
  let precioFinal = precio;

  if (precio > 1000) {
    precioFinal = precio - (precio * 0.20); 
  } else if (precio >= 500 && precio <= 1000) {
    precioFinal = precio - (precio * 0.10); 
  } 

  return precioFinal;
}
