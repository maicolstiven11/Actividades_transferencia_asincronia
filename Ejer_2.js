const paquetes = [
    { id: 1, tiempo: 1500 },
    { id: 2, tiempo: 800 },
    { id: 3, tiempo: 2000 },
    { id: 4, tiempo: 1200 }
];
// Función que simula la entrega de un paquete
function entregarPaquete(paquete) {
    return new Promise((resolve, reject) => {
        console.log(" Iniciando entrega del paquete:", paquete.id);

        setTimeout(() => {
            // Simulamos que el paquete 3 falla
            if (paquete.id === 3) {
                console.log(" Error en la entrega del paquete:", paquete.id);
                reject("Error en paquete " + paquete.id);
            } else {
                console.log(" Paquete entregado:", paquete.id);
                resolve({ id: paquete.id, estado: "Entregado", tiempo: paquete.tiempo });
            }
        }, paquete.tiempo);
    });
}

// Función principal
async function ejecutarEntregas() {
    console.log(" Iniciando entregas en paralelo...");

    const ordenFinalizacion = [];

    // Lanzamos todas las entregas en paralelo
    const promesas = paquetes.map((paquete) =>
        entregarPaquete(paquete)
            .then((resultado) => {
                ordenFinalizacion.push("Paquete " + resultado.id + " entregado");
                return resultado;
            })
            .catch((error) => {
                ordenFinalizacion.push(error);
                return { id: paquete.id, estado: "Error", tiempo: paquete.tiempo };
            })
    );

    // Esperamos a que todas terminen
    const resultados = await Promise.all(promesas);

    console.log(" Informe final:");
    console.log("Resultados:", resultados);
    console.log("Orden real de finalización:", ordenFinalizacion);
}

// Ejecutar
ejecutarEntregas();
