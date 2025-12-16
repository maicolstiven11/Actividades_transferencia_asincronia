const solicitudes = [
    { usuario: "Ana", tiempo: 1500 },
    { usuario: "Luis", tiempo: 1000 },
    { usuario: "María", tiempo: 2000 },
    { usuario: "Pedro", tiempo: 1200 }
];
// Función que simula la atención de una solicitud
function atenderSolicitud(solicitud) {
    return new Promise((resolve) => {
        console.log(" Iniciando atención de:", solicitud.usuario);
        setTimeout(() => {
            console.log(" Atención finalizada de:", solicitud.usuario);
            resolve(solicitud.tiempo);
        }, solicitud.tiempo);
    });
}

// Función principal para procesar la cola
async function procesarCola() {
    console.log(" Iniciando gestión de la cola...");

    let tiempoTotal = 0;

    for (let i = 0; i < solicitudes.length; i++) {
        const solicitud = solicitudes[i];
        const tiempo = await atenderSolicitud(solicitud);
        tiempoTotal += tiempo;
        console.log(" Usuario:", solicitud.usuario, "- Tiempo:", tiempo / 1000, "segundos");
    }

    console.log(" Tiempo total del proceso:", tiempoTotal / 1000, "segundos");
}

// Ejecutar
procesarCola();
