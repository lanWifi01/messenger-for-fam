import express from "express" // Works because of type: module in package.json
import cors from "cors"
import { pool } from './db.js';

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.json({
        say: "hello world"
    })
})
app.get('/api/health', (req, res) => {
    res.json({
        status: "ok"
    })
})
app.get('/api/health/db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS now');
    res.json({ status: 'ok', time: result.rows[0].now });
  } catch (err) {
    console.error('DB health check failed:', err.message);
    res.status(500).json({ status: 'error', message: 'Database unavailable' });
  }
});

app.listen(PORT, () => {
    console.log(`Running on http://localhost:${PORT}`)
})