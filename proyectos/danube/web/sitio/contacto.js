// Envia el formulario a la API (/api/contacto) y muestra el resultado
const formulario = document.getElementById('formulario');
const estado = document.getElementById('estado');
const boton = formulario.querySelector('button');

function mostrar(texto, tipo) {
    estado.textContent = texto;
    estado.className = 'estado ' + tipo;
}

formulario.addEventListener('submit', async (e) => {
    e.preventDefault();
    const datos = {
        nombre: formulario.nombre.value,
        email: formulario.email.value,
        mensaje: formulario.mensaje.value,
    };
    boton.disabled = true;
    mostrar('Enviando…', '');
    try {
        const r = await fetch('/api/contacto', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos),
        });
        const respuesta = await r.json().catch(() => ({}));
        if (r.ok) {
            formulario.reset();
            mostrar('Mensaje enviado. Te responderé al email que has dejado.', 'ok');
        } else {
            mostrar(respuesta.error || 'No se pudo enviar el mensaje. Inténtalo más tarde.', 'mal');
        }
    } catch (err) {
        mostrar('No hay conexión con el servidor. Inténtalo más tarde.', 'mal');
    } finally {
        boton.disabled = false;
    }
});
