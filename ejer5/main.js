import promptSync from "prompt-sync";
import { esBisiesto } from "./utilidades.js";

const prompt = promptSync();

const input = prompt("ingrese un año: ");
const añio = Number(input);

const resultado = esBisiesto(añio);

console.log(`El año ${resultado}`);