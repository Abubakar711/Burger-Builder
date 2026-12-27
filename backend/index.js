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

let dbPromise;
app.use(async (req, res, next) => {
  try {
    if (!dbPromise) dbPromise = connectDB();
    await dbPromise;
    next();
  } catch (err) {
    dbPromise = undefined;
    next(err);
  }
});
app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use("/api",userRouter)
app.use("/api",orderRouter)





if (!process.env.VERCEL) {
  app.listen(PORT || 3000, async () => {
    console.log("server is listening on port ", PORT || 3000);
    await connectDB();
  });
}

export default app;
app.get('/',(req,res)=>{
    res.send("server is usig get api")
})
