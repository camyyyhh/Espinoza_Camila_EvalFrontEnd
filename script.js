// Función que calcula el portafolio
function calcularPortafolio(capital, p1, r1, p2, r2, p3, r3, p4, r4) {
    const rentabilidadPonderada =
        (p1 * r1) / 100 +
        (p2 * r2) / 100 +
        (p3 * r3) / 100 +
        (p4 * r4) / 100;

    const valorFinal = capital * (1 + rentabilidadPonderada / 100);

    return {
        rentabilidadPonderada,
        valorFinal
    };
}

// Capturamos elementos principales
const btn = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btn.addEventListener("click", function () {
    const nombre = document.getElementById("nombre").value;
    const capital = parseFloat(document.getElementById("capital").value);

    const instrumento1 = document.getElementById("instrumento1").value;
    const porcentaje1 = parseFloat(document.getElementById("porcentaje1").value);
    const rentabilidad1 = parseFloat(document.getElementById("rentabilidad1").value);

    const instrumento2 = document.getElementById("instrumento2").value;
    const porcentaje2 = parseFloat(document.getElementById("porcentaje2").value);
    const rentabilidad2 = parseFloat(document.getElementById("rentabilidad2").value);

    const instrumento3 = document.getElementById("instrumento3").value;
    const porcentaje3 = parseFloat(document.getElementById("porcentaje3").value);
    const rentabilidad3 = parseFloat(document.getElementById("rentabilidad3").value);

    const instrumento4 = document.getElementById("instrumento4").value;
    const porcentaje4 = parseFloat(document.getElementById("porcentaje4").value);
    const rentabilidad4 = parseFloat(document.getElementById("rentabilidad4").value);

    if (
        nombre === "" ||
        isNaN(capital) ||
        instrumento1 === "" || isNaN(porcentaje1) || isNaN(rentabilidad1) ||
        instrumento2 === "" || isNaN(porcentaje2) || isNaN(rentabilidad2) ||
        instrumento3 === "" || isNaN(porcentaje3) || isNaN(rentabilidad3) ||
        instrumento4 === "" || isNaN(porcentaje4) || isNaN(rentabilidad4)
    ) {
        resultado.textContent = "Debes completar todos los campos";
        resultado.className = "";
        return;
    }

    if (capital <= 0) {
        resultado.textContent = "El capital total debe ser mayor que 0";
        resultado.className = "";
        return;
    }

    if (porcentaje1 < 0 || porcentaje1 > 100) {
        resultado.textContent = "El % asignado al instrumento 1 debe estar entre 0 y 100";
        resultado.className = "";
        return;
    }

    if (porcentaje2 < 0 || porcentaje2 > 100) {
        resultado.textContent = "El % asignado al instrumento 2 debe estar entre 0 y 100";
        resultado.className = "";
        return;
    }

    if (porcentaje3 < 0 || porcentaje3 > 100) {
        resultado.textContent = "El % asignado al instrumento 3 debe estar entre 0 y 100";
        resultado.className = "";
        return;
    }

    if (porcentaje4 < 0 || porcentaje4 > 100) {
        resultado.textContent = "El % asignado al instrumento 4 debe estar entre 0 y 100";
        resultado.className = "";
        return;
    }

    if (rentabilidad1 < -20 || rentabilidad1 > 50) {
        resultado.textContent = "La rentabilidad del instrumento 1 debe estar entre -20 y 50";
        resultado.className = "";
        return;
    }

    if (rentabilidad2 < -20 || rentabilidad2 > 50) {
        resultado.textContent = "La rentabilidad del instrumento 2 debe estar entre -20 y 50";
        resultado.className = "";
        return;
    }

    if (rentabilidad3 < -20 || rentabilidad3 > 50) {
        resultado.textContent = "La rentabilidad del instrumento 3 debe estar entre -20 y 50";
        resultado.className = "";
        return;
    }

    if (rentabilidad4 < -20 || rentabilidad4 > 50) {
        resultado.textContent = "La rentabilidad del instrumento 4 debe estar entre -20 y 50";
        resultado.className = "";
        return;
    }

    const sumaPorcentajes = porcentaje1 + porcentaje2 + porcentaje3 + porcentaje4;

    if (sumaPorcentajes !== 100) {
        resultado.textContent = `Los porcentajes deben sumar 100% (actual: ${sumaPorcentajes}%)`;
        resultado.className = "";
        return;
    }

    const datos = calcularPortafolio(
        capital,
        porcentaje1, rentabilidad1,
        porcentaje2, rentabilidad2,
        porcentaje3, rentabilidad3,
        porcentaje4, rentabilidad4
    );

    const monto1 = capital * porcentaje1 / 100;
    const monto2 = capital * porcentaje2 / 100;
    const monto3 = capital * porcentaje3 / 100;
    const monto4 = capital * porcentaje4 / 100;

    let categoria = "";

    if (datos.rentabilidadPonderada >= 10) {
        categoria = "Portafolio Agresivo";
        resultado.className = "agresivo";
    } else if (datos.rentabilidadPonderada >= 5) {
        categoria = "Portafolio Equilibrado";
        resultado.className = "equilibrado";
    } else if (datos.rentabilidadPonderada >= 0) {
        categoria = "Portafolio Conservador";
        resultado.className = "conservador";
    } else {
        categoria = "Portafolio en Riesgo";
        resultado.className = "riesgo";
    }

    resultado.innerHTML = `
        <strong>Cliente:</strong> ${nombre}<br><br>

        <strong>Monto asignado por instrumento:</strong><br>
        ${instrumento1}: $${monto1.toFixed(2)}<br>
        ${instrumento2}: $${monto2.toFixed(2)}<br>
        ${instrumento3}: $${monto3.toFixed(2)}<br>
        ${instrumento4}: $${monto4.toFixed(2)}<br><br>

        <strong>Rentabilidad ponderada:</strong> ${datos.rentabilidadPonderada.toFixed(2)}%<br>
        <strong>Valor final del portafolio:</strong> $${datos.valorFinal.toFixed(2)}<br>
        <strong>Categoría:</strong> ${categoria}
    `;
});
