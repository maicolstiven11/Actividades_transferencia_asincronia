const pedido = { id: 501 };
// Paso 1: Validar stock
function validarStock(pedido) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(" Stock validado para pedido:", pedido.id);
            // Simulamos éxito
            resolve("Stock OK");
        }, 1000);
    });
}

// Paso 2: Calcular costos
function calcularCostos(pedido) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(" Costos calculados para pedido:", pedido.id);
            // Simulamos éxito
            resolve("Costos OK");
        }, 1200);
    });
}

// Paso 3: Generar recomendaciones (opcional, paralelo)
function generarRecomendaciones(pedido) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(" Recomendaciones generadas para pedido:", pedido.id);
            resolve("Recomendaciones listas");
        }, 1500);
    });
}

// Paso 4: Enviar factura (depende de stock + costos)
function enviarFactura(pedido) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(" Factura enviada para pedido:", pedido.id);
            resolve("Factura OK");
        }, 800);
    });
}

// Función principal
async function procesarPedido(pedido) {
    console.log(" Iniciando procesamiento del pedido:", pedido.id);

    try {
        // Lanzamos recomendación en paralelo
        const promesaRecomendacion = generarRecomendaciones(pedido);

        // Obligatorios en orden
        const stock = await validarStock(pedido);
        const costos = await calcularCostos(pedido);

        // Factura depende de stock + costos
        const factura = await enviarFactura(pedido);

        // Esperamos la recomendación (aunque no bloquea la factura)
        const recomendaciones = await promesaRecomendacion;

        // Consolidamos resultados
        const resultado = {
            id: pedido.id,
            stock: stock,
            costos: costos,
            recomendaciones: recomendaciones,
            factura: factura,
            resultadoFinal: "Pedido procesado exitosamente"
        };

        console.log(" Informe final:", resultado);
    } catch (error) {
        console.log(" Error en el procesamiento:", error);
    }
}

// Ejecutar
procesarPedido(pedido);
