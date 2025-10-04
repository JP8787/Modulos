import promptSync from "prompt-sync";
import { calcularDescuento } from "./utilidades.js";
const prompt = promptSync();

const input = prompt("precio del producto: ");
const precio = Number(input);
const total = calcularDescuento(precio);

console.log(`con descuento es: ${total}`);