const usuario = {
    correo: "usuario@test.com",
    documento: "123456789",
    nombre: "Michael"
};
// Validar correo
function validarCorreo(correo) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (correo.includes("@")) {
                console.log(" Correo válido:", correo);
                resolve("OK");
            } else {
                console.log(" Correo inválido");
                reject("Error en correo");
            }
        }, 1200);
    });
}

// Validar documento
function validarDocumento(documento) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (documento.length === 9) {
                console.log(" Documento válido:", documento);
                resolve("OK");
            } else {
                console.log(" Documento inválido");
                reject("Error en documento");
            }
        }, 800);
    });
}

// Validar disponibilidad
function validarDisponibilidad(nombre) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (nombre !== "Bloqueado") {
                console.log(" Usuario disponible:", nombre);
                resolve("OK");
            } else {
                console.log(" Usuario no disponible");
                reject("Error en disponibilidad");
            }
        }, 2000);
    });
}

// Función principal sin .all y sin finally
function validarFormulario(usuario) {
    console.log(" Iniciando validación del formulario...");

    let resultados = {
        correo: null,
        documento: null,
        disponibilidad: null,
        resultadoFinal: null
    };

    let pendientes = 3; // cuántas validaciones faltan

    // Validación de correo
    validarCorreo(usuario.correo)
        .then((estado) => { resultados.correo = estado; })
        .catch((error) => { resultados.correo = error; })
        .then(() => {
            pendientes--;
            if (pendientes === 0) finalizar(resultados);
        });

    // Validación de documento
    validarDocumento(usuario.documento)
        .then((estado) => { resultados.documento = estado; })
        .catch((error) => { resultados.documento = error; })
        .then(() => {
            pendientes--;
            if (pendientes === 0) finalizar(resultados);
        });

    // Validación de disponibilidad
    validarDisponibilidad(usuario.nombre)
        .then((estado) => { resultados.disponibilidad = estado; })
        .catch((error) => { resultados.disponibilidad = error; })
        .then(() => {
            pendientes--;
            if (pendientes === 0) finalizar(resultados);
        });
}

// Consolidar resultados
function finalizar(resultados) {
    if (resultados.correo === "OK" &&
        resultados.documento === "OK" &&
        resultados.disponibilidad === "OK") {
        resultados.resultadoFinal = "Formulario validado";
    } else {
        resultados.resultadoFinal = "Validación fallida";
    }

    console.log(" Informe final:", resultados);
}

// Ejecutar
validarFormulario(usuario);
