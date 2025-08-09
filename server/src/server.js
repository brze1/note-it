import express from 'express'
import notesRoutes  from "./routes/notesRoutes.js"
import connectDB from "./config/db.js"
import dotenv from "dotenv";
import { rateLimiter } from './middleware/rateLimiter.js';
import cors from "cors"

dotenv.config();


const app = express()
const port = process.env.PORT




// Middleware
app.use(cors())
app.use(express.json()); // This middleware will parse the JSON bodies
app.use(rateLimiter)



// app.use((req,res,next) => {
//   console.log(`Recieved a ${req.method} & request URL is ${req.url}`);
  
//   next();
// })


app.use("/api/notes", notesRoutes);


connectDB().then(()=>{
  app.listen(port, () => {
    
  console.log(`App listening on port ${port}`);
  });
});




