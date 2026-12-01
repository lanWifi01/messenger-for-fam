import express from "express" // Works because of type: module in package.json
import cors from "cors"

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
app.get('/health', (req, res) => {
    res.json({
        status: "ok"
    })
})

app.listen(PORT, () => {
    console.log(`Running on http://localhost:${PORT}`)
})