import { rateLimit } from "../config/upstash.js";
export const rateLimiter = async (req,res,next) => {
    try {
        const {success} = await rateLimit.limit("rate-limit");

        if(!success){
            return res.status(429).json({message: "Too many requests..."})
        }
        next();

    }
    catch(err){
        console.log("rateLimit Error");
        next(err);
        

    }
    
}