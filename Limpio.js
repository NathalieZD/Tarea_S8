let total = 0;

function actualizarTotal(valor) {
  total += valor;
  return total;
}

function resetTotal() {
  total = 0;
  return total;
}

function initApp() {
  const descripcionInput = document.getElementById("descripcion");
  const montoInput = document.getElementById("monto");
  const tipoSelect = document.getElementById("tipo");
  const agregarBtn = document.getElementById("agregarBtn");
  const historialList = document.getElementById("historial");
  const totalSpan = document.getElementById("total");

  agregarBtn.addEventListener("click", () => {
    const descripcion = descripcionInput.value.trim();
    const monto = parseFloat(montoInput.value);
    const tipo = tipoSelect.value;

    if (!descripcion || isNaN(monto) || monto <= 0) {
      alert("Por favor ingresa una descripción y monto válido");
      return;
    }

    const li = document.createElement("li");
    li.textContent = `${tipo.toUpperCase()}: ${descripcion} - ${monto}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";
    deleteBtn.addEventListener("click", () => {
      historialList.removeChild(li);
      actualizarTotal(tipo === "ingreso" ? -monto : monto);
      totalSpan.textContent = total;
    });

    li.appendChild(deleteBtn);
    historialList.appendChild(li);

    actualizarTotal(tipo === "ingreso" ? monto : -monto);
    totalSpan.textContent = total;

    descripcionInput.value = "";
    montoInput.value = "";
    tipoSelect.value = "gasto";
  });
}

module.exports = { actualizarTotal, resetTotal, initApp };
