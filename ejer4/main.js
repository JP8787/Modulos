import promptSync from "prompt-sync";

import { nivelRiesgo } from "./utilidades.js";

const prompt = promptSync();
const edadInput = prompt("ingrese su edad: ");
const edad = Number(edadInput);

const enfermedadInput = prompt("tiene enfermedades previas Si/NO: ");
const tieneEnfermedades = enfermedadInput.toLowerCase() == "si";

const resultado = nivelRiesgo(edad, tieneEnfermedades);
console.log(`nivel de riesgo es de: ${resultado}`);