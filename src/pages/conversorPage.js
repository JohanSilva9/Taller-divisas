let tasas = {
  "USD": { "EUR": 0.9, "COP": 4000 },
  "EUR": { "USD": 1.1, "COP": 4500 },
  "COP": { "USD": 0.00025, "EUR": 0.00022 }
};

// Cargar tasas guardadas en localStorage
function cargarTasas() {
  const guardadas = localStorage.getItem("tasasDivisas");
  if (guardadas) {
    tasas = JSON.parse(guardadas);
  }
}
cargarTasas();

export default function conversorPage() {
  const section = document.createElement("section");
  section.classList.add("conversor-page");

  const title = document.createElement("h2");
  title.textContent = "Conversor de Divisas";
  section.appendChild(title);

  const inputMonto = document.createElement("input");
  inputMonto.type = "number";
  inputMonto.placeholder = "Ingrese monto";
  section.appendChild(inputMonto);

  const selectOrigen = document.createElement("select");
  Object.keys(tasas).forEach(moneda => {
    const option = document.createElement("option");
    option.value = moneda;
    option.textContent = moneda;
    selectOrigen.appendChild(option);
  });
  section.appendChild(selectOrigen);

  const selectDestino = document.createElement("select");
  Object.keys(tasas).forEach(moneda => {
    const option = document.createElement("option");
    option.value = moneda;
    option.textContent = moneda;
    selectDestino.appendChild(option);
  });
  section.appendChild(selectDestino);

  const resultadoDiv = document.createElement("div");
  resultadoDiv.classList.add("resultado");
  section.appendChild(resultadoDiv);

  
  const btnConvertir = document.createElement("button");
  btnConvertir.textContent = "Convertir";
  btnConvertir.classList.add("btn-primary");

  btnConvertir.addEventListener("click", () => {
    const monto = parseFloat(inputMonto.value);
    const origen = selectOrigen.value;
    const destino = selectDestino.value;

    resultadoDiv.textContent = "";

    if (!monto || monto <= 0) {
      resultadoDiv.textContent = " El monto debe ser mayor a 0.";
      return;
    }
    if (origen === destino) {
      resultadoDiv.textContent = " La moneda de origen y destino no pueden ser iguales.";
      return;
    }

    const tasa = tasas[origen]?.[destino];
    if (!tasa) {
      resultadoDiv.textContent = " No existe tasa de conversión definida.";
      return;
    }

    const resultado = monto * tasa;
    resultadoDiv.textContent = `${monto} ${origen} = ${resultado.toLocaleString()} ${destino}`;
  });

  section.appendChild(btnConvertir);

  return section;
}
