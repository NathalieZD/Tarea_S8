const { actualizarTotal, resetTotal, initApp } = require("./Limpio.js");

beforeEach(() => {
  resetTotal();

  document.body.innerHTML = `
    <input id="descripcion" />
    <input id="monto" />
    <select id="tipo">
      <option value="ingreso">Ingreso</option>
      <option value="gasto">Gasto</option>
    </select>
    <button id="agregarBtn"></button>
    <ul id="historial"></ul>
    <span id="total"></span>
  `;

  initApp();
});

test("agregar ingreso actualiza el total y el DOM", () => {
  const descripcionInput = document.getElementById("descripcion");
  const montoInput = document.getElementById("monto");
  const tipoSelect = document.getElementById("tipo");
  const agregarBtn = document.getElementById("agregarBtn");
  const historialList = document.getElementById("historial");
  const totalSpan = document.getElementById("total");

  descripcionInput.value = "Venta";
  montoInput.value = "100";
  tipoSelect.value = "ingreso";

  agregarBtn.click();

  expect(historialList.children.length).toBe(1);
  expect(totalSpan.textContent).toBe("100");
});
