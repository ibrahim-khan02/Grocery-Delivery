import "dotenv/config";
import express, { NextFunction, Request, Response } from 'express';
import cors from "cors";
//for db connection 
import mongoose from 'mongoose';
//for dns 
import dns from "dns";
import User from "./models/User.js";
import Address from "./models/Address.js";
import Product from "./models/Product.js";
import DeliveryPartner from "./models/DeliveryPartner.js";
import Order from "./models/Order.js";
import authRouter from "./routes/authoRoutes.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

// Middleware
app.use(cors())
app.use(express.json());

const dbURL = process.env.ATLASDB_URL as string;

if(!dbURL)
{
    console.log("Atlas URl not found");
}


mongoose.connect(dbURL)

.then(()=>{
    console.log("MongoDb Connected");
console.log("DataBase",mongoose.connection.name);

})

.catch((err)=> 
    console.error(" MongoDB Connection Failed",err)

);

/* const user = await User.create(
    {
        name:"Ibrahim User",
        email:"test@gmail.com",
        password:"ibrahim123",
        phone:123456789,
        avatar:"sample",
        createdAt:"12/07/09",
        updatedAt:"12/09/07"
    }
);
 */

const port = process.env.PORT || 5000;

app.get('/', (req: Request, res: Response) => {
    res.send('Server is Live!');
});

app.use('/api/auth',authRouter)

/* error handeling */
app.use((error:any , req:Request , res:Response, next:NextFunction)=>{
    console.error(error)
    res.status(500).json({message:error.message})

})

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});