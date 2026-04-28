import express from 'express';
import cors from 'cors';
import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'productos_bd',
  user: 'postgres',
  password: 'root'
});

const app = express();

app.use(cors());
app.use(express.json());

// Crear tabla si no existe
await pool.query(`
  CREATE TABLE IF NOT EXISTS participantes (
    id TEXT PRIMARY KEY,
    nombre TEXT,
    email TEXT,
    edad INTEGER,
    pais TEXT,
    modalidad TEXT,
    tecnologias TEXT[],
    nivel TEXT,
    "aceptaTerminos" BOOLEAN
  )
`);

// GET /participantes
app.get('/participantes', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM participantes');
  res.json(rows);
});

// POST /participantes
app.post('/participantes', async (req, res) => {
  const p = req.body;
  await pool.query(
    `INSERT INTO participantes VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
    [p.id, p.nombre, p.email, p.edad, p.pais, p.modalidad, p.tecnologias, p.nivel, p.aceptaTerminos]
  );
  res.status(201).json(p);
});

// DELETE /participantes/:id
app.delete('/participantes/:id', async (req, res) => {
  await pool.query('DELETE FROM participantes WHERE id = $1', [req.params.id]);
  res.status(204).send();
});

app.listen(3001, () => console.log('Backend corriendo en http://localhost:3001'));
