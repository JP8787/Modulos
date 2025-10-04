import promptSync from "prompt-sync";
import {consultarLibrosPorPalabraClaveTitulo,consultarLibrosPaginas} from "./utilidades.js";

const prompt = promptSync();
let opcion = "";

do {
    
  console.log("1) Buscar libros por palabra en el titulo");
  console.log("2) Listar titulos y número de páginas");
  console.log("3) Salir");

  opcion = prompt("Elija una opcion: ");

  if (opcion === "1") {
    const palabra = prompt("Ingrese la palabra a buscar en el titulo: ");
    const resultados = consultarLibrosPorPalabraClaveTitulo(palabra);
    
    if (resultados.length === 0) {
      console.log("No se encontraron libros.");
    } else {
      for (let i = 0; i < resultados.length; i++) {
        const libro = resultados[i];
        console.log(
          `${libro.titulo} , autor: ${libro.autor} , paginas: ${libro.numeroPaginas} , editorial: ${libro.editorial} , idioma: ${libro.idioma}`
        );
      }
    }
  } else if (opcion === "2") {
    const lista = consultarLibrosPaginas();
    console.log("Listado de titulos y numero de paginas:");
    for (let i = 0; i < lista.length; i++) {
      const item = lista[i];
      console.log(`- ${item.titulo}: ${item.numeroPaginas} paginas`);
    }
  } else if (opcion === "3") {
    console.log("salio");
  } else {
    console.log("no valida");
  }
} while (opcion !== "3");