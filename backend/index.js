import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors"
import { connectDB } from "./config/db.config.js";
import userRouter from "./routes/authRoute.js";
import orderRouter from "./routes/orderRoute.js"
const app = express();


const PORT = process.env.PORT

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use("/api",userRouter)
app.use("/api",orderRouter)





app.listen(PORT, async ()=>{
    console.log("server is listening on port ", PORT);
    console.log(PORT);
    await connectDB();
})
app.get('/',(req,res)=>{
    res.send("server is usig get api")
})
