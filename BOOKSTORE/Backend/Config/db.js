import mongoose from 'mongoose';

 

const connectDB = async()=>{
    try{
 await mongoose.connect(process.env.Database);
 console.log("DataBase Connected Successfully !");
    } catch{(err)
     console.log("Database Connection Failed !", err)
    }
}

export default connectDB;