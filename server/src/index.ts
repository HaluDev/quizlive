import express, { Express } from "express";
import cors, { CorsOptions } from "cors"

import { env } from "@/config/env.js";

import rootRouter from "@/routes/v1/index.js"

const corsOptions: CorsOptions = {
    origin: (origin, callback) => {
        if (!origin || env.CLIENT_URL.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("Bị chặn bởi CORS"))
        }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}

const app: Express = express()

app.use(cors(corsOptions))
app.use(express.json())

app.use("/api", rootRouter)

app.listen(env.PORT, () => {
    console.log(`Server chạy ở PORT: ${env.PORT}`)
})