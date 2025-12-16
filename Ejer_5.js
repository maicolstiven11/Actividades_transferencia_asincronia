const usuario = { id: 101 };

// Servicio A: disponibilidad
function servicioA(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(" Servicio A listo");
            resolve("Disponibilidad OK");
        }, 1000);
    });
}

// Servicio B: datos usuario
function servicioB(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(" Servicio B listo");
            resolve("Datos OK");
        }, 1200);
    });
}

// Servicio C: historial
function servicioC(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(" Servicio C listo");
            resolve("Historial OK");
        }, 1500);
    });
}

// Servicio D: recomendaciones (depende de B y C)
function servicioD(datos, historial) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(" Servicio D listo");
            resolve("Recomendaciones OK");
        }, 800);
    });
}

// Función principal
async function integrar(usuario) {
    console.log(" Iniciando integración...");

    try {
        // A, B y C en paralelo
        const promesaA = servicioA(usuario.id);
        const promesaB = servicioB(usuario.id);
        const promesaC = servicioC(usuario.id);

        const resultadoA = await promesaA;
        const resultadoB = await promesaB;
        const resultadoC = await promesaC;

        // D depende de B y C
        const resultadoD = await servicioD(resultadoB, resultadoC);

        // Informe final
        const informe = {
            id: usuario.id,
            disponibilidad: resultadoA,
            datos: resultadoB,
            historial: resultadoC,
            recomendaciones: resultadoD,
            estado: "Integración exitosa"
        };

        console.log(" Informe final:", informe);
    } catch (error) {
        console.log(" Error en integración:", error);
    }
}

// Ejecutar
integrar(usuario);
