import promptSync from "prompt-sync";
import { categoriaIMC } from "./utilidades.js";

const prompt = promptSync();
const input = prompt("Ingrese su índice de masa corporal: ");
const imc = Number(input);

const categoria = categoriaIMC(imc);
console.log(` IMC es: ${categoria}`);