import express from "express";
import Router from "./Routes/bookroute.js";
import  connectDB  from "./Config/db.js";
import cors from "cors";
import dotenv from 'dotenv';
dotenv.config();
const PORT = 3000;
const app = express();
app.use(cors());

app.use(express.json());
connectDB();


app.use('/', Router); 

app.listen(PORT,()=>{
    console.log('Server Started Successfully !')
})
