import express from "express"
import { createOrder, getOrders } from "../controllers/orderController.js"
import { secure } from "../middlewares/authMiddleware.js"


const orderRouter = express.Router()

orderRouter.get("/orders",  secure, getOrders)
orderRouter.post("/order", secure, createOrder)


export default orderRouter