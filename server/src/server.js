import express from 'express'
import notesRoutes  from "./routes/notesRoutes.js"
import connectDB from "./config/db.js"
import dotenv from "dotenv";
import { rateLimiter } from './middleware/rateLimiter.js';
import cors from "cors"
import path from 'path'

dotenv.config();


const app = express()
const port = process.env.PORT
const __dirname = path.resolve()



// Middleware
app.use(cors())
app.use(express.json()); // This middleware will parse the JSON bodies
app.use(rateLimiter)



// app.use((req,res,next) => {
//   console.log(`Recieved a ${req.method} & request URL is ${req.url}`);
  
//   next();
// })


app.use("/api/notes", notesRoutes);

app.use(express.static(path.join(__dirname,"../client/dist")))

app.get("*",(req,res)=>{
  res.sendFile(path.join(__dirname,"../client","dist","index.html"))
})


connectDB().then(()=>{
  app.listen(port, () => {
    
  console.log(`App listening on port ${port}`);
  });
});




