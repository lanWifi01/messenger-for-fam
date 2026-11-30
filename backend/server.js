import express from "express"
import cors from "cors"

const app = express()

app.listen(8080, () => {
    console.log("Server on 8080.")
})