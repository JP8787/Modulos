import Alcancia from "./alcancia.js";
const alcancia = new Alcancia();

const actualizarContadores = () => {
  document.getElementById("Mo200").textContent = alcancia.moneda200;
  document.getElementById("Mo500").textContent = alcancia.moneda500;
  document.getElementById("Mo1000").textContent = alcancia.moneda1000;
}

document.getElementById("btn200")?.addEventListener("click", () => {
  alcancia.agregarMoneda200();
  actualizarContadores();
});

document.getElementById("btn500")?.addEventListener("click", () => {
  alcancia.agregarMoneda500();
  actualizarContadores();
});

document.getElementById("btn1000")?.addEventListener("click", () => {
  alcancia.agregarMoneda1000();
  actualizarContadores();
});

document.getElementById("btnContar")?.addEventListener("click", () => {
  document.getElementById("Mo200").textContent = alcancia.moneda200;
  document.getElementById("Mo500").textContent = alcancia.moneda500;
  document.getElementById("Mo1000").textContent = alcancia.moneda1000;

});

document.getElementById("btnTotal").addEventListener("click", () => {
  const total = alcancia.calcularTotalAhorrado();
  document.getElementById("total").textContent = "$ " + total;
});

document.getElementById("btnRomper").addEventListener("click", () => {
  const total = alcancia.romper();
  document.getElementById("Mo200").textContent = alcancia.moneda200;
  document.getElementById("Mo500").textContent = alcancia.moneda500;
  document.getElementById("Mo1000").textContent = alcancia.moneda1000;
  document.getElementById("total").textContent = "$ " + total;

});

document.getElementById("btnNueva").addEventListener("click", () => {
  alcancia.nueva();
  document.getElementById("Mo200").textContent = alcancia.moneda200;
  document.getElementById("Mo500").textContent = alcancia.moneda500;
  document.getElementById("Mo1000").textContent = alcancia.moneda1000;
  document.getElementById("total").textContent = "$ " + alcancia.calcularTotalAhorrado();

});