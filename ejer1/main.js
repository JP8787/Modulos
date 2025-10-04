import promptSync from "prompt-sync";
import { enRango } from "./utilidades.js";

const prompt = promptSync();

const input = prompt("ingrese un numero: ");
const numero = Number(input);

console.log(enRango(numero));