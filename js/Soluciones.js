function calcularEntrada() {
  const edadInput = document.getElementById("edad");
  const resultado = document.getElementById("resultadoEntrada");
  const edad = parseInt(edadInput.value);
  let costo;
  if (isNaN(edad) || edad < 0) {
    resultado.textContent = "Por favor, ingresa una edad válida.";
    return;
  }
  if (edad > 1 && edad < 4) {
    costo = "Gratis";
  } else if (edad >= 4 && edad <= 8) {
    costo = "$2";
  } else if (edad >= 9 && edad <= 16) {
    costo = "$5";
  } else if (edad >= 17 && edad <= 35) {
    costo = "$7";
  } else if (edad > 35) {
    costo = "$10";
  } else {
    costo = "No aplica (menores de 2 años)";
  }

  resultado.textContent = "Costo de entrada: " + costo;
}
function calcularCategoria(){
    const codigoInput = document.getElementById("codigo");
    const resultado = document.getElementById("resultadoCategoria");
    const codigo = codigoInput.value;
    let pares = 0;
    let categoria;
    if (!/^\d{3}$/.test(codigo)) {
    resultado.textContent = "Por favor, ingresa un código válido de 3 cifras.";
    return;
  }
    for (let i = 0; i < codigo.length; i++) {
    const digito = parseInt(codigo[i]);
    if (digito % 2 === 0) {
      pares++;
    }
  }
  switch (pares) {
    case 3:
      categoria = "Director General";
      break;
    case 2:
      categoria = "Directivo";
      break;
    case 1:
      categoria = "Staff";
      break;
    default:
      categoria = "Seguridad";
  }

  resultado.textContent = "Categoría: " + categoria;
}
function calcularPendiente() {
  const x1 = parseFloat(document.getElementById("x1").value);
  const y1 = parseFloat(document.getElementById("y1").value);
  const x2 = parseFloat(document.getElementById("x2").value);
  const y2 = parseFloat(document.getElementById("y2").value);
  const resultado = document.getElementById("resultadoPendiente");
  let m;

  if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
    resultado.textContent = "Por favor, completa todos los campos con números válidos.";
    return;
  }

  if (x2 === x1) {
    resultado.textContent = "La pendiente es indefinida (división por cero).";
    return;
  }

  m = (y2 - y1) / (x2 - x1);
  resultado.textContent = "La pendiente de la recta es: " + m;
}

function evaluarClima() {
  const temperatura = parseFloat(document.getElementById("temperatura").value);
  const humedad = parseFloat(document.getElementById("humedad").value);
  const resultado = document.getElementById("resultadoClima");
  let mensaje;

  if (isNaN(temperatura) || isNaN(humedad)) {
    resultado.textContent = "Por favor, ingresa valores válidos para temperatura y humedad.";
    return;
  }

  if (temperatura < 10) {
    mensaje = "Clima frío";
  } else if (temperatura >= 10 && temperatura <= 25) {
    if (humedad < 60) {
      mensaje = "Clima templado y seco";
    } else {
      mensaje = "Clima templado y húmedo";
    }
  } else if (temperatura >= 26 && temperatura <= 35) {
    mensaje = "Clima cálido";
  } else if (temperatura > 35) {
    mensaje = "Clima caluroso extremo, mantente hidratado";
  } else {
    mensaje = "Valores fuera de rango, verifica los datos";
  }

  resultado.textContent = mensaje;
}
