const apiKey = 'ebdf642f9f16754d3d42eca1';
const apiURL = "https://v6.exchangerate-api.com/v6/ebdf642f9f16754d3d42eca1/latest/USD"; 


/* -------------------------- */
/*    FECHA AUTOMÁTICA        */
/* -------------------------- */
const footer = document.getElementById("footer");
const hoy = new Date().toLocaleDateString("es-PY");
footer.textContent = `© ${hoy} — Creado por Eduardo Aranda`;

/* -------------------------- */
/*   MODO CLARO / OSCURO      */
/* -------------------------- */
const botonModo = document.getElementById("modo-toggle");

botonModo.addEventListener("click", () => {
    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {
        botonModo.textContent = "☀️ Modo claro";
    } else {
        botonModo.textContent = "🌙 Modo oscuro";
    }
});


/* -------------------------- */
/*   OBTENER TIPOS DE CAMBIO  */
/* -------------------------- */
async function obtenerTiposDeCambio(monto) {
    try {
        const respuesta = await fetch(apiURL);
        if (!respuesta.ok) {
            throw new Error("Error al conectar con la API");
        }

        const datos = await respuesta.json();

        const usd = Number(monto);
        const pyg = usd * datos.conversion_rates.PYG;
        const ars = usd * datos.conversion_rates.ARS;
        const brl = usd * datos.conversion_rates.BRL;

        const div = document.getElementById("resultados");

        div.innerHTML = `
            <p><strong>Monto ingresado:</strong> USD ${usd}</p>
            <p><strong>Guaraní (PYG):</strong> ${pyg.toLocaleString()}</p>
            <p><strong>Peso Argentino (ARS):</strong> ${ars.toFixed(2)}</p>
            <p><strong>Real Brasileño (BRL):</strong> ${brl.toFixed(2)}</p>
        `;

    } catch (error) {
        console.error(error);
        document.getElementById("resultados").innerText = "No se pudieron cargar los datos.";
    }
}


/* -------------------------- */
/*     VALIDACIÓN INPUT       */
/* -------------------------- */
document.getElementById("btn-convertir").addEventListener("click", () => {
    const monto = document.getElementById("monto").value;

    if (monto === "" || monto <= 0) {
        alert("Ingresa un monto válido mayor a 0");
        return;
    }

    obtenerTiposDeCambio(monto);
});
