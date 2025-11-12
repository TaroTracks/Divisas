//conversión
let tasas = {
  usd: 18.2,
  eur: 19.7,
  jpy: 0.12,
  gbp: 23.4
};

//convertir
function convertirDivisa(cantidad, moneda) {
  if (!tasas[moneda]) return 0;
  return cantidad / tasas[moneda];
}

//mostrar resultado en el DOM
function mostrarResultado(cantidad, moneda, resultado) {
  let simbolo = "";

  switch (moneda) {
    case "usd": simbolo = "$"; break;
    case "eur": simbolo = "€"; break;
    case "jpy": simbolo = "¥"; break;
    case "gbp": simbolo = "£"; break;
  }

  document.getElementById("resultado").innerHTML = `
    <p>${cantidad} MXN = ${simbolo}${resultado.toFixed(2)}</p>
  `;
}

//escuchador del formulario
document.getElementById("formDivisas").addEventListener("submit", function(e) {
  e.preventDefault();

  const cantidad = parseFloat(document.getElementById("cantidad").value);
  const moneda = document.getElementById("monedaDestino").value;

  const resultado = convertirDivisa(cantidad, moneda);
  mostrarResultado(cantidad, moneda, resultado);
});