//1. import mongoose
const mongoose=require('mongoose')
//2 define connection string
const connectionString=process.env.DATABASE //process.env stores environment variables.DATABASE should contain your MongoDB Atlas connection URL.
//2 connection code
//This tells Mongoose to connect to MongoDB using your connection string
mongoose.connect(connectionString).then(()=>{
    console.log("Mongodb atlas connection established");
    
})
.catch((error)=>{
    console.log("Mongodb atlas connection error",error);
    
})