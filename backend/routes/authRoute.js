import express from "express"
import { signUp,logIn } from "../controllers/authController.js";
import { secure } from "../middlewares/authMiddleware.js";

const userRouter = express.Router()

userRouter.post("/signUp",  signUp)
userRouter.post("/logIn",   logIn)


export default userRouter;