const test = require('node:test');
const assert = require('node:assert');
const { validarContacto } = require('./validar');

test('un mensaje correcto no da error', () => {
    assert.strictEqual(validarContacto({ nombre: 'Ana', email: 'ana@x.es', mensaje: 'Hola' }), null);
});

test('los campos vacios dan error', () => {
    assert.ok(validarContacto({ nombre: '', email: 'ana@x.es', mensaje: 'Hola' }));
    assert.ok(validarContacto({ nombre: 'Ana', email: 'ana@x.es', mensaje: '   ' }));
    assert.ok(validarContacto({}));
    assert.ok(validarContacto(null));
});

test('un email sin @ da error', () => {
    assert.ok(validarContacto({ nombre: 'Ana', email: 'anax.es', mensaje: 'Hola' }));
});

test('un mensaje de mas de 2000 caracteres da error', () => {
    assert.ok(validarContacto({ nombre: 'Ana', email: 'ana@x.es', mensaje: 'a'.repeat(2001) }));
    assert.strictEqual(validarContacto({ nombre: 'Ana', email: 'ana@x.es', mensaje: 'a'.repeat(2000) }), null);
});

test('tildes, comillas e intentos de inyeccion SQL se aceptan como texto', () => {
    assert.strictEqual(validarContacto({ nombre: "Robert'); DROP TABLE mensajes;--", email: 'r@x.es', mensaje: 'Canción "ñ"' }), null);
});
