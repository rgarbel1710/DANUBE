// Comprueba los datos del formulario. Devuelve el texto del error o null si todo esta bien.
function validarContacto(body) {
    if (!body || typeof body !== 'object') return 'Datos no validos';
    const { nombre, email, mensaje } = body;
    for (const campo of [nombre, email, mensaje]) {
        if (typeof campo !== 'string' || campo.trim() === '') {
            return 'Nombre, email y mensaje son obligatorios';
        }
    }
    if (nombre.length > 100) return 'El nombre es demasiado largo';
    if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'El email no es valido';
    if (mensaje.length > 2000) return 'El mensaje no puede pasar de 2000 caracteres';
    return null;
}

module.exports = { validarContacto };
