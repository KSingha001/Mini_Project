import express from "express";
import authMiddleware from "../middleware/auth.js";
import { placeOrder, userOrders,listOrders, updateOrderStatus } from "../controllers/orderController.js";

const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.get("/list", listOrders); // Admin view
orderRouter.post("/status", updateOrderStatus); // Admin updates status
orderRouter.post("/userorders",authMiddleware,userOrders)

export default orderRouter;
