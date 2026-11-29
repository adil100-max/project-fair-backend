//1.loads .env file contents into process.env by defaults
require('dotenv').config()//config() is a method provide by the dotenv package without config port and db connection undefined
// 2.import express 
const express=require('express')
//3.import cors
const cors=require('cors')
//7import DB
const db=require('./DB/connection')
//8 import router
const router=require('./Routes/router')
const applicationMiddleware = require('./Middlewares/applicationMiddlewares')
//4 create a server application using express.pfServer application name.
//creates an Express application instance which acts as the main server object used to define routes,middleware, and start the backend server.
 
 
const pfServer=express()//
// 5.use
pfServer.use(cors())//it allows you front end communicate with backend connect two different orgin
pfServer.use(express.json())//Return middleware that only parses
//9
pfServer.use(applicationMiddleware)
pfServer.use(router)//Express loads all routes inside router into your main server.
//used to export images from backend
pfServer.use('/uploads',express.static('./uploads'))


//6 port creation
const PORT = process.env.PORT || 4000 // server run on environment port or 4000
pfServer.listen(PORT,()=>{
    console.log('pfServer listening on port' +PORT); //listen() is an Express method used to start the server and make it listen for incoming HTTP requests on a specified port.
    
})
pfServer.get('/',(req,res)=>{
    res.send("welcome to Project-fair")

})