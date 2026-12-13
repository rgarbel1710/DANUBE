const express = require('express');
const { Pool } = require('pg');
const { validarContacto } = require('./validar');

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
});

const app = express();
app.use(express.json({ limit: '10kb' }));

app.get('/api/salud', (req, res) => res.json({ ok: true }));

app.post('/api/contacto', async (req, res) => {
    const error = validarContacto(req.body);
    if (error) return res.status(400).json({ error });
    try {
        // consulta PARAMETRIZADA ($1, $2, $3): evita la inyeccion SQL
        const r = await pool.query(
            'INSERT INTO mensajes (nombre, email, mensaje) VALUES ($1, $2, $3) RETURNING id',
            [req.body.nombre.trim(), req.body.email.trim(), req.body.mensaje.trim()]
        );
        res.status(201).json({ id: r.rows[0].id });
    } catch (e) {
        console.error('Error guardando el mensaje:', e.message);
        res.status(503).json({ error: 'No se pudo guardar el mensaje, prueba mas tarde' });
    }
});

// JSON mal formado u otros errores: respuesta en JSON, no una pagina HTML
app.use((err, req, res, next) => {
    res.status(400).json({ error: 'Datos no validos' });
});

// espera a que la base de datos responda antes de abrir el puerto
async function esperarBD() {
    for (;;) {
        try {
            await pool.query('SELECT 1');
            console.log('Conectado a la base de datos');
            return;
        } catch (e) {
            console.log('Base de datos no disponible, reintento en 3 segundos...');
            await new Promise((r) => setTimeout(r, 3000));
        }
    }
}

esperarBD().then(() => {
    app.listen(3000, () => console.log('API escuchando en el puerto 3000'));
});
