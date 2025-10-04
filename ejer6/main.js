import promptSync from "prompt-sync";
import { esElegibleParaPrestamo } from "./utilidades.js";

const prompt = promptSync();
const salarioInput = prompt("Ingrese su salario mensual: ");
const salario = Number(salarioInput);

const puntajeInput = prompt("Ingrese su puntaje de credito: ");
const puntajeCredito = Number(puntajeInput);

const resultado = esElegibleParaPrestamo(salario, puntajeCredito);
console.log(`Resultado: ${resultado}`);