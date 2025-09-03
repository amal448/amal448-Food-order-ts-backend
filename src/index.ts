import type { Request,Response,NextFunction } from "express";
import express from 'express'
import mongoose from 'mongoose';
import userRoute from './routes/userRoute.js';
import cors from 'cors';
import dotenv from "dotenv";
dotenv.config();


const app = express()
app.use(express.json())
app.use(cors())


app.get("/health",async(req:Request,res:Response)=>{
res.send({message:"health ok!"})
})

app.use('/api/user',userRoute)

mongoose.connect(process.env.MONGO_URL as string).then(() => {
  console.log("DataBase is Running");
  app.listen(3000, () => {
    console.log("Server is Running");
  })

}).catch((err: string) => {
  console.log(err)
})
