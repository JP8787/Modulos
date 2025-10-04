import libros from "./libros.json" with { type: "json" };

export function consultarLibrosPorPalabraClaveTitulo(palabra) {
  const palabraMin = String(palabra).toLowerCase();
  const encontrados = [];

  for (let i = 0; i < libros.length; i++) {
    const libro = libros[i];
    const tituloMin = String(libro.titulo).toLowerCase();
    if (tituloMin.includes(palabraMin)) {
      encontrados.push(libro);
    }
  }
  return encontrados;
}

export function consultarLibrosPaginas() {
  const resultado = [];

  for (let i = 0; i < libros.length; i++) {
    const libro = libros[i];
    const info = {
      titulo: libro.titulo,
      numeroPaginas: libro.numeroPaginas
    };
    resultado.push(info);
  }

  return resultado;
}