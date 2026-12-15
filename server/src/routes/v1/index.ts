import { Router, Request, Response } from "express"
import healthRouter from "./health/index.js"

const router = Router()

router.use("/v1", healthRouter)

export default router