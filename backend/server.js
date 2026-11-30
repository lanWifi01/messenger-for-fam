import express from "express"
import cors from "cors"

const app = express()

app.get('/', (req, res) => {
    res.json({
        say: "hello"
    })
})
app.get('/health', (req, res) => {
    res.json({
        status: "ok"
    })
})

app.listen(8080, () => {
    console.log("Server on 8080.")
})