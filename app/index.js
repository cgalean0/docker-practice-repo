const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

// 1. Definimos solo el objeto de configuración (POJO)
const dbConfig = {
  host: 'db',
  user: 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// 2. Usamos un Pool con Promesas. 
// El pool gestiona reconexiones y esperas automáticamente si la DB está saturada o reiniciando.
const pool = mysql.createPool(dbConfig);
const db = pool.promise();

// 3. Verificación inicial de conexión (opcional pero recomendada)
async function testConnection() {
  try {
    await db.query('SELECT 1');
    console.log('✅ Conexión exitosa a MySQL (Pool listo)');
  } catch (err) {
    console.error('❌ Error inicial de conexión, el pool reintentará al recibir peticiones:', err.message);
  }
}
testConnection();

// --- Endpoints con async/await ---

// Endpoint para agregar un producto
app.post("/items", async (req, res) => {
  const { id, name, price, amount } = req.body;
  if (!name) return res.status(400).send("El nombre es requerido");

  try {
    // Usamos destructuración para obtener los resultados
    await db.query('INSERT INTO items (id, name, price, amount) VALUES (?, ?, ?, ?)', [id, name, price, amount]);
    res.status(201).send('Item guardado con éxito 🚀');
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Endpoint para listar todos los productos
app.get("/items", async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM items');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log('API corriendo en http://localhost:3000 🚀');
});